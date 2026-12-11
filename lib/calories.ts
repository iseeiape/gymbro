// Calculul caloriilor folosit și de /calculator și de calculatorul din homepage.
// O singură sursă: aceleași date de intrare dau aceleași cifre pe tot site-ul.

export type Sex = 'male' | 'female'
export type Goal = 'lose' | 'maintain' | 'gain'

export const ACTIVITY_LEVELS = [
  { value: '1.2', label: 'Sedentar (birou, fără sport)', short: 'Sedentar' },
  { value: '1.375', label: 'Ușor activ (sport 1-3 zile/săpt)', short: '1–3 antrenamente/săpt' },
  { value: '1.55', label: 'Moderat activ (sport 3-5 zile/săpt)', short: '3–5 antrenamente/săpt' },
  { value: '1.725', label: 'Foarte activ (sport 6-7 zile/săpt)', short: '6–7 antrenamente/săpt' },
  { value: '1.9', label: 'Extrem de activ (sport zilnic + muncă fizică)', short: 'Zilnic + muncă fizică' },
] as const

export type CalorieInput = { sex: Sex; age: number; weight: number; height: number; activity: number; goal: Goal }

export type CalorieResult = {
  bmr: number
  tdee: number
  target: number
  macros: { protein: number; carbs: number; fats: number }
  water: number
}

export function calculateCalories({ sex, age, weight, height, activity, goal }: CalorieInput): CalorieResult {
  // Ecuația Mifflin-St Jeor
  const bmr = 10 * weight + 6.25 * height - 5 * age + (sex === 'male' ? 5 : -161)
  const tdee = Math.round(bmr * activity)

  let target = tdee
  if (goal === 'lose') target = tdee - 500
  if (goal === 'gain') target = tdee + 500

  // [proteine, carbohidrați, grăsimi] ca procent din calorii
  const split: Record<Goal, [number, number, number]> = {
    lose: [0.4, 0.3, 0.3],
    gain: [0.3, 0.5, 0.2],
    maintain: [0.3, 0.4, 0.3],
  }
  const [p, c, f] = split[goal]

  return {
    bmr: Math.round(bmr),
    tdee,
    target,
    macros: {
      protein: Math.round((target * p) / 4),
      carbs: Math.round((target * c) / 4),
      fats: Math.round((target * f) / 9),
    },
    water: Math.round(weight * 35), // 35 ml / kg
  }
}
