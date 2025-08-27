export type MetricType = 'seconds' | 'reps'

export interface StrengthTestDef {
  id: string
  title: string
  instructions: string[]
  userPrompt: string
  metric: MetricType
}

export const strengthTests: StrengthTestDef[] = [
  {
    id: 'single-leg-glute-bridge-eccentric-hold',
    title: '1. Single-Leg Glute Bridge – Eccentric Hold',
    instructions: [
      'Lie on your back with knees bent, feet flat.',
      'Lift one leg off the ground and extend it straight.',
      'Press through the heel of the grounded foot to raise your hips into a bridge.',
      'Hold this position, keeping hips level, without letting them sag.',
    ],
    userPrompt: 'Hold for as many seconds as you can while maintaining level hips and stable form.',
    metric: 'seconds',
  },
  {
    id: 'single-leg-glute-bridge-concentric-drive',
    title: '2. Single-Leg Glute Bridge – Concentric Drive',
    instructions: [
      'Start lying on your back with one foot flat on the floor, the other leg extended.',
      'Drive through your grounded heel to lift your hips into a bridge.',
      'Lower back down with control, then repeat.',
    ],
    userPrompt: 'Perform as many controlled repetitions as possible without hip drop or excessive arching.',
    metric: 'reps',
  },
  {
    id: 'nordic-hamstring-eccentric-control',
    title: '3. Nordic Hamstring Eccentric Control Test',
    instructions: [
      'Kneel on a padded surface with ankles secured (by a partner or under a fixed object).',
      'Slowly lean your body forward from the knees, resisting with your hamstrings.',
      'Keep hips extended and torso straight.',
      'Catch yourself with your hands when you can’t control further.',
    ],
    userPrompt: 'Lower yourself as slowly as possible. The goal is maximum time under control before catching yourself.',
    metric: 'seconds',
  },
  {
    id: 'bodyweight-hamstring-curl-supine-heel-drag',
    title: '4. Bodyweight Hamstring Curl (Supine Heel Drag)',
    instructions: [
      'Lie on your back with knees bent and heels on the floor.',
      'Lift hips into a bridge.',
      'Slowly slide heels away from your body, then pull them back in.',
      'Keep hips lifted throughout.',
    ],
    userPrompt: 'Complete as many controlled curls as possible while keeping hips raised.',
    metric: 'reps',
  },
  {
    id: 'single-leg-hip-stability-drop',
    title: '5. Single-Leg Hip Stability Drop Test',
    instructions: [
      'Stand tall on one leg at the edge of a small step or stable surface.',
      'Allow the opposite hip to drop slightly, then use your stance leg’s hip muscles to raise it back to level.',
      'Keep chest upright and pelvis facing forward.',
    ],
    userPrompt: 'Perform as many controlled hip drops and lifts as possible without twisting or leaning.',
    metric: 'reps',
  },
  {
    id: 'side-lying-hip-abduction-concentric-control',
    title: '6. Side-Lying Hip Abduction – Concentric Control',
    instructions: [
      'Lie on your side with legs stacked and straight.',
      'Lift your top leg upward against gravity, keeping it straight.',
      'Lower slowly back down with control.',
      'Avoid rolling your hips forward or backward.',
    ],
    userPrompt: 'Perform as many clean repetitions as possible without losing hip alignment.',
    metric: 'reps',
  },
  {
    id: 'reverse-hyperextension-eccentric-control',
    title: '7. Reverse Hyperextension – Eccentric Control Test',
    instructions: [
      'Lie face down on a bench with hips at the edge and legs hanging straight down.',
      'Grip the bench for support.',
      'Lift your legs until they are level with your torso.',
      'Slowly lower them back down, resisting gravity.',
    ],
    userPrompt: 'Perform as many slow, controlled lowering reps as possible without swinging.',
    metric: 'reps',
  },
] 