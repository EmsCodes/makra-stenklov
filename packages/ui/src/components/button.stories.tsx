import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import { ArrowRight, Mail } from "lucide-react"

import { Button } from "@workspace/ui/components/button"

const meta = {
  title: "Primitives/Button",
  component: Button,
  parameters: {
    docs: {
      description: {
        component:
          "Knapp for handlinger. Bruk `asChild` med en lenke når trykket fører til en ny side eller seksjon.",
      },
    },
  },
  args: { children: "Send melding", variant: "default", size: "default", disabled: false },
  argTypes: {
    variant: {
      description: "Utseendet på knappen",
      control: "select",
      options: ["default", "outline", "secondary", "ghost", "link"],
    },
    size: {
      description: "Størrelsen på knappen",
      control: "select",
      options: ["default", "sm", "lg", "icon"],
    },
    asChild: {
      description: "Legger stilen på barnet, for eksempel en lenke, i stedet for en `<button>`",
      control: false,
    },
    disabled: { description: "Gjør knappen utilgjengelig", control: "boolean" },
    children: { description: "Teksten i knappen", control: "text" },
  },
} satisfies Meta<typeof Button>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const Outline: Story = { args: { variant: "outline" } }

export const Secondary: Story = { args: { variant: "secondary" } }

export const Ghost: Story = { args: { variant: "ghost" } }

export const Link: Story = { args: { variant: "link" } }

export const Small: Story = { args: { size: "sm" } }

export const Large: Story = { args: { size: "lg" } }

export const WithIcon: Story = {
  args: {
    children: (
      <>
        Se prosjektet <ArrowRight aria-hidden />
      </>
    ),
  },
  argTypes: { children: { control: false } },
}

export const IconOnly: Story = {
  args: { size: "icon", "aria-label": "Send e-post", children: <Mail aria-hidden /> },
  argTypes: { children: { control: false } },
}

export const Disabled: Story = { args: { disabled: true } }

export const AsLink: Story = {
  args: { asChild: true, children: <a href="#kontakt">Ta kontakt</a> },
  argTypes: { children: { control: false }, disabled: { control: false } },
}
