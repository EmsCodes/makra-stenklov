import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import { Sparkles } from "lucide-react"

import { Badge } from "@workspace/ui/components/badge"

const meta = {
  title: "Primitives/Badge",
  component: Badge,
  parameters: {
    docs: {
      description: {
        component: "Liten merkelapp for kategorier, teknologier og status.",
      },
    },
  },
  args: { children: "Frontend", variant: "default" },
  argTypes: {
    variant: {
      description: "Utseendet på merkelappen",
      control: "select",
      options: ["default", "secondary", "outline"],
    },
    asChild: {
      description: "Legger stilen på barnet, for eksempel en lenke, i stedet for en `<span>`",
      control: false,
    },
    children: { description: "Teksten i merkelappen", control: "text" },
  },
} satisfies Meta<typeof Badge>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const Secondary: Story = { args: { variant: "secondary" } }

export const Outline: Story = { args: { variant: "outline" } }

export const WithIcon: Story = {
  args: {
    children: (
      <>
        <Sparkles aria-hidden /> KI
      </>
    ),
  },
  argTypes: { children: { control: false } },
}

export const AsLink: Story = {
  args: { asChild: true, children: <a href="#prosjekter">UX/UI</a> },
  argTypes: { children: { control: false } },
}
