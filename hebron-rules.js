// Shared continuity rules for the Hebron teaching simulation and published notices.
const hebronSectors = ['transport','energy','water','emergency','health','waste'];
const hebronPlaces = ['university','school'];
function validHebronInputs(input){
  return input && hebronPlaces.includes(input.place) && Array.isArray(input.alerts) &&
    input.alerts.length<=6 && input.alerts.every(k=>hebronSectors.includes(k)) &&
    new Set(input.alerts).size===input.alerts.length &&
    Number.isInteger(input.slot) && input.slot>=9 && input.slot<=12;
}
function hebronDecision({alerts,slot}){
  const has=k=>alerts.includes(k);
  const mode=has('energy')?'offline':has('emergency')||has('water')||has('health')||has('waste')?'remote':has('transport')?'delay':'onsite';
  // The demo timetable reserves 10:00 for a lab and 12:00 for an exam.
  let hour=slot+(mode==='delay'?1:0);
  const conflict=[10,12].includes(hour)?hour:0;
  if(conflict)hour++;
  return {mode,hour,conflict,level:has('emergency')||alerts.length>=3?'high':alerts.length?'moderate':'normal'};
}

