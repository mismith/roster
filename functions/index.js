const {onRequest} = require('firebase-functions/v2/https');
const {calendar} = require('./calendar');
async function read(path) {
  const res = await fetch('https://mismith.firebaseio.com/roster-io/data/'+path+'.json',{signal:AbortSignal.timeout(15000)});
  if (!res.ok) throw Error('Database read failed');
  return res.json();
}
exports.rosterCalendar = onRequest({region:'us-central1',cpu:'gcf_gen1',maxInstances:2,timeoutSeconds:30,invoker:'public',requiresRole:['roles/logging.logWriter']},async(req,res)=>{
  if(req.method!=='GET'){res.status(405).set('Allow','GET').end();return;}
  const id=req.query.rosterId;
  if(typeof id!=='string'||!id||id.length>128||/[.#$\[\]\/]/.test(id)){res.status(400).json({success:false,error:'Roster not specified or invalid'});return;}
  try {
    const [roster,users,invites,events]=await Promise.all([read('rosters/'+id),read('users'),read('invites'),read('rosters:events/'+id)]);
    if(!roster){res.status(404).json({success:false,error:'Roster not found'});return;}
    res.set('Content-Type','text/calendar; charset=utf-8').set('Content-Disposition','inline; filename="roster.ics"').send(calendar(id,roster,users||{},invites||{},events||{},'https://mismith-roster-io.web.app'));
  } catch { res.status(502).json({success:false,error:'Calendar temporarily unavailable'}); }
});
