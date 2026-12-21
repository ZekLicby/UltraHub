import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect } from 'storybook/test'
import { TurkishAudioButton } from './TurkishAudioButton'

const meta = {
  title: 'Components/TurkishAudioButton',
  component: TurkishAudioButton,
  tags: ['autodocs', 'ai-generated'],
  args: { text: 'şeker' },
} satisfies Meta<typeof TurkishAudioButton>

export default meta
type Story = StoryObj<typeof meta>

class FakeUtterance {
  text: string
  lang = ''
  rate = 1
  voice: unknown = null
  constructor(text: string) {
    this.text = text
  }
}

const fakeEngine = (voices: { lang: string; name: string }[]) => {
  const spoken: { text: string; lang: string }[] = []
  const original = Object.getOwnPropertyDescriptor(window, 'speechSynthesis')
  const originalUtterance = window.SpeechSynthesisUtterance
  window.SpeechSynthesisUtterance = FakeUtterance as unknown as typeof SpeechSynthesisUtterance
  Object.defineProperty(window, 'speechSynthesis', {
    configurable: true,
    value: {
      getVoices: () => voices,
      cancel: () => undefined,
      speak: (utterance: FakeUtterance) => spoken.push({ text: utterance.text, lang: utterance.lang }),
    },
  })
  const restore = () => {
    if (original) Object.defineProperty(window, 'speechSynthesis', original)
    window.SpeechSynthesisUtterance = originalUtterance
  }
  return { spoken, restore }
}

export const Default: Story = {}

export const SpeaksWithTheTurkishVoice: Story = {
  play: async ({ canvas, userEvent }) => {
    const engine = fakeEngine([{ lang: 'tr-TR', name: 'Voz turca' }])
    try {
      await userEvent.click(canvas.getByRole('button', { name: 'Ouvir "şeker" em turco (voz sintética)' }))
      await expect(engine.spoken).toEqual([{ text: 'şeker', lang: 'tr-TR' }])
      await expect(canvas.queryByRole('status')).toBeNull()
    } finally {
      engine.restore()
    }
  },
}

export const WarnsWhenTheSystemHasNoTurkishVoice: Story = {
  play: async ({ canvas, userEvent }) => {
    const engine = fakeEngine([{ lang: 'pt-BR', name: 'Voz brasileira' }])
    try {
      await userEvent.click(canvas.getByRole('button', { name: /Ouvir/ }))
      await expect(await canvas.findByRole('status')).toHaveTextContent('Seu sistema não tem voz em turco instalada.')
      await expect(engine.spoken).toEqual([])
    } finally {
      engine.restore()
    }
  },
}
