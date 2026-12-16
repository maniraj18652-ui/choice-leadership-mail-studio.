/* Choice Leadership Mail Studio — Outlook event-based formatter.
   Runs only on a new message whose body contains the app's transport token.
   It replaces that token with HTML and leaves any Outlook signature outside
   the token range untouched. No Graph API or account sign-in is used. */

(function () {
  "use strict";
  var START = "[[CHOICE_HTML_BEGIN]]";
  var END = "[[CHOICE_HTML_END]]";

  function getBodyHtmlAsync() {
    return new Promise(function (resolve, reject) {
      Office.context.mailbox.item.body.getAsync(Office.CoercionType.Html, function (result) {
        if (result.status === Office.AsyncResultStatus.Succeeded) resolve(result.value);
        else reject(new Error(result.error && result.error.message ? result.error.message : "Outlook body read failed"));
      });
    });
  }

  function getSubjectAsync() {
    return new Promise(function (resolve, reject) {
      Office.context.mailbox.item.subject.getAsync(function (result) {
        if (result.status === Office.AsyncResultStatus.Succeeded) resolve(result.value || "");
        else reject(new Error(result.error && result.error.message ? result.error.message : "Outlook subject read failed"));
      });
    });
  }

  function setBodyAsync(html) {
    return new Promise(function (resolve, reject) {
      Office.context.mailbox.item.body.setAsync(
        html,
        { coercionType: Office.CoercionType.Html },
        function (result) {
          if (result.status === Office.AsyncResultStatus.Succeeded) resolve();
          else reject(new Error(result.error && result.error.message ? result.error.message : "Outlook body update failed"));
        }
      );
    });
  }

  function decodeUtf8Base64(value) {
    var binary = atob(value);
    var bytes = new Uint8Array(binary.length);
    for (var i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
    return new TextDecoder("utf-8").decode(bytes);
  }

  function findMarkerRange(root, startToken, endToken) {
    var walker = root.ownerDocument.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    var nodes = [];
    var fullText = "";
    var node;
    while ((node = walker.nextNode())) {
      nodes.push({ node: node, start: fullText.length, length: node.nodeValue.length });
      fullText += node.nodeValue;
    }
    var startIndex = fullText.indexOf(startToken);
    if (startIndex < 0) return null;
    var endIndex = fullText.indexOf(endToken, startIndex + startToken.length);
    if (endIndex < 0) return null;
    var payload = fullText.slice(startIndex + startToken.length, endIndex).trim();
    if (!/^[A-Za-z0-9+/=]+$/.test(payload)) return null;

    function locate(offset) {
      for (var i = 0; i < nodes.length; i++) {
        var item = nodes[i];
        if (offset >= item.start && offset <= item.start + item.length) {
          return { node: item.node, offset: offset - item.start };
        }
      }
      return null;
    }
    var start = locate(startIndex);
    var end = locate(endIndex + endToken.length);
    if (!start || !end) return null;
    var range = root.ownerDocument.createRange();
    range.setStart(start.node, start.offset);
    range.setEnd(end.node, end.offset);
    return { range: range, payload: payload };
  }

  async function applyChoiceHtmlIfPresent() {
    var subject = await getSubjectAsync().catch(function () { return ""; });
    var bodyHtml = await getBodyHtmlAsync().catch(function () { return ""; });
    var hasTransport = bodyHtml && bodyHtml.indexOf(START) >= 0 && bodyHtml.indexOf(END) >= 0;
    var isChoiceSubject = /^Congratulations,|^Celebrating Our Partners in Excellence/i.test(String(subject || ""));
    if (!hasTransport) return { applied: false, shouldRetry: isChoiceSubject };

    var parsed = new DOMParser().parseFromString(bodyHtml, "text/html");
    var found = findMarkerRange(parsed.body, START, END);
    if (!found) return { applied: false, shouldRetry: isChoiceSubject };
    var html = decodeUtf8Base64(found.payload);
    if (!html || html.indexOf("<") < 0) return { applied: false, shouldRetry: false };

    var htmlDoc = new DOMParser().parseFromString(html, "text/html");
    var fragment = parsed.createDocumentFragment();
    while (htmlDoc.body.firstChild) {
      fragment.appendChild(parsed.importNode(htmlDoc.body.firstChild, true));
      htmlDoc.body.removeChild(htmlDoc.body.firstChild);
    }
    found.range.deleteContents();
    found.range.insertNode(fragment);
    await setBodyAsync(parsed.body.innerHTML);
    return { applied: true, shouldRetry: false };
  }

  function onNewMessageComposeHandler(event) {
    var finished = false;
    function complete() {
      if (!finished) {
        finished = true;
        event.completed();
      }
    }
    var attempt = 0;
    var maxAttempts = 18;
    function runAttempt() {
      applyChoiceHtmlIfPresent().then(function (result) {
        if (result.applied || !result.shouldRetry || ++attempt >= maxAttempts) {
          complete();
          return;
        }
        setTimeout(runAttempt, 250);
      }).catch(function () {
        if (++attempt >= maxAttempts) complete();
        else setTimeout(runAttempt, 250);
      });
    }
    runAttempt();
  }

  Office.actions.associate("onNewMessageComposeHandler", onNewMessageComposeHandler);
}());