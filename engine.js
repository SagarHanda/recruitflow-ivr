(function(root,factory){const engine=factory();if(typeof module==='object'&&module.exports)module.exports=engine;else root.RecruitFlow=engine})(typeof globalThis!=='undefined'?globalThis:this,function(){
const menu='This is an automated recruitment test. Press 1 if interested, 2 if not interested, 3 to request a callback, or 4 to opt out of future calls.';
const outcomes={
'1':['Interested','Candidate selected interested. The simulated call is complete.','Thank you for your interest. Goodbye.'],
'2':['Not interested','Candidate selected not interested. The simulated call is complete.','Thank you for your response. Goodbye.'],
'3':['Callback requested','Candidate requested a callback. No real callback has been scheduled.','Thank you. Your callback request has been noted in this simulation. Goodbye.'],
'4':['Opted out','Candidate was added to the simulated do-not-call list. A new call will be blocked.','You have opted out of future calls. Thank you. Goodbye.']
};
const initial=()=>({status:'ready',dnc:false,steps:['waiting','waiting','waiting','waiting'],result:'No response yet',detail:'Select a keypad option during a call.',prompt:'Start a simulated call to hear or read the recruitment menu.',events:['Demo ready. Awaiting start.']});
function transition(s,action,key){
const next={...s,steps:[...s.steps],events:[]};
if(action==='reset')return initial();
if(action==='clear'){if(s.status==='active')return s;return {...initial(),events:['Simulated opt-out cleared. Demo ready.']}}
if(action==='start'){
 if(s.status==='active')return s;
 if(s.dnc)return {...next,status:'blocked',steps:['blocked','waiting','waiting','waiting'],result:'Call blocked',detail:'The pre-call guard found the simulated opt-out. No call request was made.',prompt:'Call blocked: opted-out number. Clear the simulated opt-out to try again.',events:['Pre-call check: do-not-call entry found.','CALL BLOCKED — no request sent.']};
 return {...next,status:'active',steps:['done','done','active','waiting'],result:'Awaiting selection',detail:'Choose a response using the keypad or your keyboard.',prompt:menu,events:['Pre-call check passed (demo identity).','Simulated outbound request accepted.','IVR prompt played; awaiting keypad input.']};
}
if(s.status!=='active')return s;
if(action==='end')return {...next,status:'complete',steps:['done','done','done','done'],result:'Call ended',detail:'The simulated call was ended before a response was recorded.',prompt:'Call ended. You can start again.',events:['Call ended by demo user. No response recorded.']};
if(action==='key'){
 const value=outcomes[key];
 if(!value)return {...next,status:'complete',steps:['done','done','done','done'],result:'Invalid input',detail:'Unsupported key. The prototype routes invalid input to hangup.',prompt:'Invalid selection. Call ended. Please start again.',events:['Unsupported keypad input: '+key+'.','Simulated call ended.']};
 const dnc=key==='4'||s.dnc;
 return {...next,status:'complete',dnc,steps:['done','done','done','done'],result:value[0],detail:value[1],prompt:value[2],events:['DTMF key '+key+' received.','Outcome: '+value[0]+'.',...(key==='4'?['Simulated do-not-call entry added.']:[]),'Acknowledgement; simulated call ended.']};
}
return s;
}
return {initial,transition};
});
