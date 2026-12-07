const ical = require('ical-generator');
const moment = require('moment-timezone');
const TIMEZONE = 'America/Edmonton';
function calendar(rosterId, roster, users, invites, events, origin) {
  const cal = ical({domain:'roster.mismith.io',timezone:TIMEZONE,name:roster.name,prodId:{company:'Roster IO',product:'roster.mismith.io'}});
  for (const [eventId,event] of Object.entries(events || {})) {
    const start = moment.tz(event.date, TIMEZONE);
    if (!event.date || !start.isValid()) continue;
    const item = cal.createEvent({id:eventId,summary:event.name,description:event.notes,start:start.toDate(),end:start.clone().add(1,'hours').toDate(),location:event.location,url:origin+'/roster/'+encodeURIComponent(rosterId)+'/'+encodeURIComponent(eventId)});
    for (const uid of Object.values(roster.participants || {})) {
      const user = users[uid];
      if (user) item.createAttendee({name:user.name,email:user.email,status:({'1':'accepted','0':'declined','-1':'tentative'})[event.rsvps?.[uid]?.status]});
    }
    for (const id of Object.values(roster.invites || {})) {
      const invite = invites[id];
      if (invite) item.createAttendee({name:invite.name,email:invite.email});
    }
  }
  return cal.toString();
}
module.exports = {calendar};
