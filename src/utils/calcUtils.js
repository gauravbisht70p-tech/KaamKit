import { parseLocalDate } from './format';

export function calculateGst({ amount, rate, mode }) {
  const baseInput = Number(amount);
  const gstRate = Number(rate);

  if (!Number.isFinite(baseInput) || baseInput < 0 || !Number.isFinite(gstRate) || gstRate < 0) {
    return null;
  }

  let netAmount;
  let gstAmount;
  let totalAmount;

  if (mode === 'exclusive') {
    netAmount = baseInput;
    gstAmount = (netAmount * gstRate) / 100;
    totalAmount = netAmount + gstAmount;
  } else {
    totalAmount = baseInput;
    netAmount = totalAmount / (1 + gstRate / 100);
    gstAmount = totalAmount - netAmount;
  }

  return {
    netAmount,
    gstAmount,
    totalAmount,
    cgst: gstAmount / 2,
    sgst: gstAmount / 2,
    igst: gstAmount,
    halfRate: gstRate / 2,
  };
}

export function calculateEmi({ principal, annualRate, tenureMonths }) {
  const P = Number(principal);
  const rAnnual = Number(annualRate);
  const n = Math.round(Number(tenureMonths));

  if (!Number.isFinite(P) || P <= 0 || !Number.isFinite(rAnnual) || rAnnual < 0 || !Number.isFinite(n) || n <= 0) {
    return null;
  }

  let emi;
  if (rAnnual === 0) {
    emi = P / n;
  } else {
    const r = rAnnual / 12 / 100;
    const factor = Math.pow(1 + r, n);
    emi = (P * r * factor) / (factor - 1);
  }

  const totalPayment = emi * n;
  const totalInterest = totalPayment - P;

  const schedule = [];
  let balance = P;
  const r = rAnnual / 12 / 100;
  let yearPrincipal = 0;
  let yearInterest = 0;

  for (let month = 1; month <= n; month += 1) {
    const interest = rAnnual === 0 ? 0 : balance * r;
    const principalPaid = month === n ? balance : emi - interest;
    balance = Math.max(0, balance - principalPaid);
    yearPrincipal += principalPaid;
    yearInterest += interest;

    if (month % 12 === 0 || month === n) {
      schedule.push({
        year: Math.ceil(month / 12),
        principalPaid: yearPrincipal,
        interestPaid: yearInterest,
        totalPaid: yearPrincipal + yearInterest,
        endingBalance: balance,
      });
      yearPrincipal = 0;
      yearInterest = 0;
    }
  }

  return {
    emi,
    totalPayment,
    totalInterest,
    principal: P,
    months: n,
    principalShare: (P / totalPayment) * 100,
    interestShare: (totalInterest / totalPayment) * 100,
    yearlySchedule: schedule,
  };
}

function getExactYMD(startDate, endDate) {
  let years = endDate.getFullYear() - startDate.getFullYear();
  let months = endDate.getMonth() - startDate.getMonth();
  let days = endDate.getDate() - startDate.getDate();

  if (days < 0) {
    months -= 1;
    const prevMonthEnd = new Date(endDate.getFullYear(), endDate.getMonth(), 0);
    days += prevMonthEnd.getDate();
  }
  if (months < 0) {
    years -= 1;
    months += 12;
  }

  return { years, months, days };
}

export function calculateAge(dobIso, asOfIso) {
  const dob = parseLocalDate(dobIso);
  const asOf = parseLocalDate(asOfIso);
  if (!dob || !asOf) return { error: 'Please select valid dates.' };
  if (dob > asOf) return { error: 'Date of birth cannot be after the "Age as of" date.' };

  const { years, months, days } = getExactYMD(dob, asOf);
  const msPerDay = 24 * 60 * 60 * 1000;
  const utcDob = Date.UTC(dob.getFullYear(), dob.getMonth(), dob.getDate());
  const utcAsOf = Date.UTC(asOf.getFullYear(), asOf.getMonth(), asOf.getDate());
  const totalDays = Math.floor((utcAsOf - utcDob) / msPerDay);
  const totalWeeks = Math.floor(totalDays / 7);
  const remainingWeekDays = totalDays % 7;
  const totalMonths = years * 12 + months;
  const totalHours = totalDays * 24;

  // Next birthday
  let nextBirthday = new Date(asOf.getFullYear(), dob.getMonth(), dob.getDate());
  // Handle Feb 29 on non-leap years by moving to Feb 28 / Mar 1 (standard: Mar 1)
  if (dob.getMonth() === 1 && dob.getDate() === 29 && nextBirthday.getMonth() !== 1) {
    nextBirthday = new Date(asOf.getFullYear(), 2, 1);
  }
  if (nextBirthday < asOf || (nextBirthday.getTime() === asOf.getTime())) {
    if (nextBirthday.getTime() === asOf.getTime()) {
      return {
        years,
        months,
        days,
        totalMonths,
        totalWeeks,
        remainingWeekDays,
        totalDays,
        totalHours,
        daysToNextBirthday: 0,
        isBirthdayToday: true,
        bornWeekday: dob.toLocaleDateString('en-US', { weekday: 'long' }),
        nextBirthdayWeekday: nextBirthday.toLocaleDateString('en-US', { weekday: 'long' }),
      };
    }
    nextBirthday = new Date(asOf.getFullYear() + 1, dob.getMonth(), dob.getDate());
    if (dob.getMonth() === 1 && dob.getDate() === 29 && nextBirthday.getMonth() !== 1) {
      nextBirthday = new Date(asOf.getFullYear() + 1, 2, 1);
    }
  }
  const utcNext = Date.UTC(nextBirthday.getFullYear(), nextBirthday.getMonth(), nextBirthday.getDate());
  const daysToNextBirthday = Math.round((utcNext - utcAsOf) / msPerDay);

  return {
    years,
    months,
    days,
    totalMonths,
    totalWeeks,
    remainingWeekDays,
    totalDays,
    totalHours,
    daysToNextBirthday,
    isBirthdayToday: false,
    bornWeekday: dob.toLocaleDateString('en-US', { weekday: 'long' }),
    nextBirthdayWeekday: nextBirthday.toLocaleDateString('en-US', { weekday: 'long' }),
  };
}

export function calculateDateDifference(startIso, endIso, includeEnd = false) {
  const startRaw = parseLocalDate(startIso);
  const endRaw = parseLocalDate(endIso);
  if (!startRaw || !endRaw) return { error: 'Please select valid start and end dates.' };

  let reversed = false;
  let start = startRaw;
  let end = endRaw;
  if (start > end) {
    reversed = true;
    start = endRaw;
    end = startRaw;
  }

  const endAdjusted = includeEnd
    ? new Date(end.getFullYear(), end.getMonth(), end.getDate() + 1)
    : end;

  const { years, months, days } = getExactYMD(start, endAdjusted);
  const msPerDay = 24 * 60 * 60 * 1000;
  const utcStart = Date.UTC(start.getFullYear(), start.getMonth(), start.getDate());
  const utcEnd = Date.UTC(end.getFullYear(), end.getMonth(), end.getDate());
  const totalDays = Math.floor((utcEnd - utcStart) / msPerDay) + (includeEnd ? 1 : 0);

  // Fast accurate weekday/weekend count
  const fullWeeks = Math.floor(totalDays / 7);
  const rem = totalDays % 7;
  let weekdays = fullWeeks * 5;
  let weekends = fullWeeks * 2;
  const startDow = start.getDay();
  for (let i = 0; i < rem; i += 1) {
    const dow = (startDow + i) % 7;
    if (dow === 0 || dow === 6) weekends += 1;
    else weekdays += 1;
  }

  return {
    reversed,
    years,
    months,
    days,
    totalDays,
    weeks: Math.floor(totalDays / 7),
    remainingDays: totalDays % 7,
    hours: totalDays * 24,
    weekdays,
    weekends,
  };
}

export function calculateCgpa(rows) {
  let totalCredits = 0;
  let totalWeighted = 0;
  let validCount = 0;

  for (const row of rows) {
    const credits = Number(row.credits);
    const grade = Number(row.grade);
    if (
      row.credits !== '' &&
      row.grade !== '' &&
      Number.isFinite(credits) &&
      credits > 0 &&
      Number.isFinite(grade) &&
      grade >= 0
    ) {
      totalCredits += credits;
      totalWeighted += credits * grade;
      validCount += 1;
    }
  }

  if (totalCredits === 0 || validCount === 0) return null;

  return {
    cgpa: totalWeighted / totalCredits,
    totalCredits,
    totalWeighted,
    subjectCount: validCount,
  };
}

export function calculateAttendance({ attended, total, targetPercent }) {
  const A = Number(attended);
  const T = Number(total);
  const target = Number(targetPercent);

  if (
    !Number.isFinite(A) ||
    !Number.isFinite(T) ||
    !Number.isFinite(target) ||
    T <= 0 ||
    A < 0 ||
    target <= 0 ||
    target > 100
  ) {
    return { error: 'Please enter valid numbers (total classes > 0, target between 1% and 100%).' };
  }

  if (A > T) {
    return { error: 'Attended classes cannot be greater than total classes held.' };
  }

  const currentPercent = (A / T) * 100;
  const p = target / 100;

  if (currentPercent >= target) {
    const canMiss = Math.max(0, Math.floor((A - p * T) / p));
    const afterMissPercent = T + canMiss > 0 ? (A / (T + canMiss)) * 100 : currentPercent;
    return {
      status: 'safe',
      currentPercent,
      targetPercent: target,
      canMiss,
      mustAttend: 0,
      afterMissPercent,
      attended: A,
      total: T,
    };
  }

  // Below target
  if (p >= 1) {
    return {
      status: 'impossible',
      currentPercent,
      targetPercent: target,
      canMiss: 0,
      mustAttend: null,
      attended: A,
      total: T,
    };
  }

  const mustAttend = Math.max(0, Math.ceil((p * T - A) / (1 - p)));
  const afterAttendPercent = ((A + mustAttend) / (T + mustAttend)) * 100;

  return {
    status: 'short',
    currentPercent,
    targetPercent: target,
    canMiss: 0,
    mustAttend,
    afterAttendPercent,
    attended: A,
    total: T,
  };
}
