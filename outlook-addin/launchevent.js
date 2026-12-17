/* Choice Leadership Mail Studio — Outlook event-based HTML formatter.
   Replaces the app's transport token with rich HTML in the current compose body.
   No Microsoft Graph, mailbox password, or automatic sending is used. */
(function(){
  "use strict";
  var START="[[CHOICE_HTML_BEGIN]]",END="[[CHOICE_HTML_END]]";
  var SUBJECT_RE=/^(Congratulations,|Celebrating Our Partners in Excellence)/i;
  function getBodyHtmlAsync(){return new Promise(function(resolve,reject){Office.context.mailbox.item.body.getAsync(Office.CoercionType.Html,function(r){if(r.status===Office.AsyncResultStatus.Succeeded)resolve(r.value||"");else reject(new Error(r.error&&r.error.message||"Could not read Outlook body"));});});}
  function getSubjectAsync(){return new Promise(function(resolve,reject){Office.context.mailbox.item.subject.getAsync(function(r){if(r.status===Office.AsyncResultStatus.Succeeded)resolve(r.value||"");else reject(new Error(r.error&&r.error.message||"Could not read Outlook subject"));});});}
  function setBodyAsync(html){return new Promise(function(resolve,reject){Office.context.mailbox.item.body.setAsync(html,{coercionType:Office.CoercionType.Html},function(r){if(r.status===Office.AsyncResultStatus.Succeeded)resolve();else reject(new Error(r.error&&r.error.message||"Could not format Outlook body"));});});}
  function decodeUtf8Base64(value){var binary=atob(value),bytes=new Uint8Array(binary.length);for(var i=0;i<binary.length;i++)bytes[i]=binary.charCodeAt(i);return new TextDecoder("utf-8").decode(bytes);}
  function findMarkerRange(root){
    var walker=root.ownerDocument.createTreeWalker(root,NodeFilter.SHOW_TEXT),nodes=[],fullText="",node;
    while((node=walker.nextNode())){nodes.push({node:node,start:fullText.length,length:node.nodeValue.length});fullText+=node.nodeValue;}
    var startIndex=fullText.indexOf(START);if(startIndex<0)return null;
    var endIndex=fullText.indexOf(END,startIndex+START.length);if(endIndex<0)return null;
    var payload=fullText.slice(startIndex+START.length,endIndex).replace(/\\s+/g,"");if(!/^[A-Za-z0-9+/=]+$/.test(payload))return null;
    function locate(offset){for(var i=0;i<nodes.length;i++){var item=nodes[i];if(offset>=item.start&&offset<=item.start+item.length)return {node:item.node,offset:offset-item.start};}return null;}
    var a=locate(startIndex),b=locate(endIndex+END.length);if(!a||!b)return null;
    var range=root.ownerDocument.createRange();range.setStart(a.node,a.offset);range.setEnd(b.node,b.offset);return {range:range,payload:payload};
  }
  async function applyToken(){
    var result=await Promise.all([getSubjectAsync(),getBodyHtmlAsync()]);
    var subject=result[0],bodyHtml=result[1],parsed=new DOMParser().parseFromString(bodyHtml,"text/html");
    var found=findMarkerRange(parsed.body);
    if(!found)return {applied:false,retry:SUBJECT_RE.test(String(subject||""))||!String(subject||"").trim()};
    var html=decodeUtf8Base64(found.payload);if(!html||html.indexOf("<")<0)return {applied:false,retry:false};
    var htmlDoc=new DOMParser().parseFromString(html,"text/html"),fragment=parsed.createDocumentFragment();
    while(htmlDoc.body.firstChild){fragment.appendChild(parsed.importNode(htmlDoc.body.firstChild,true));htmlDoc.body.removeChild(htmlDoc.body.firstChild);}
    found.range.deleteContents();found.range.insertNode(fragment);await setBodyAsync(parsed.body.innerHTML);
    return {applied:true,retry:false};
  }
  function onNewMessageComposeHandler(event){
    var done=false,attempt=0,maxAttempts=30;
    function complete(){if(!done){done=true;event.completed();}}
    function run(){applyToken().then(function(r){if(r.applied||!r.retry||++attempt>=maxAttempts){complete();return;}setTimeout(run,300);}).catch(function(){if(++attempt>=maxAttempts)complete();else setTimeout(run,300);});}
    setTimeout(run,350);
  }
  Office.actions.associate("onNewMessageComposeHandler",onNewMessageComposeHandler);
}());
