import type { Meta, StoryObj } from "@storybook/nextjs-vite"

import { Badge } from "@workspace/ui/components/badge"
import { Button } from "@workspace/ui/components/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@workspace/ui/components/card"

const meta = {
  title: "Primitives/Card",
  component: Card,
  subcomponents: { CardHeader, CardTitle, CardDescription, CardContent, CardFooter },
  parameters: {
    docs: {
      description: {
        component:
          "Flate som samler innhold som hører sammen. Kortet settes sammen av små deler, og du bruker bare dem du trenger. `CardTitle` er en `<h3>`, så kortet bør ligge under en `<h2>`.",
      },
    },
  },
  args: { className: "w-80" },
  argTypes: {
    className: { description: "Ekstra Tailwind-klasser, for eksempel bredde", control: "text" },
    children: { control: false },
  },
} satisfies Meta<typeof Card>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    children: (
      <>
        <CardHeader>
          <CardTitle>Designsystem</CardTitle>
          <CardDescription>Komponenter som ser like ut overalt</CardDescription>
        </CardHeader>
        <CardContent>
          <p>Farger, fonter og komponenter samlet på ett sted, med støtte for lys og mørk modus.</p>
        </CardContent>
      </>
    ),
  },
}

export const WithFooter: Story = {
  args: {
    children: (
      <>
        <CardHeader>
          <CardTitle>Designsystem</CardTitle>
          <CardDescription>Komponenter som ser like ut overalt</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-wrap gap-2">
          <Badge variant="outline">React</Badge>
          <Badge variant="outline">Tailwind CSS</Badge>
        </CardContent>
        <CardFooter>
          <Button variant="outline">Les mer</Button>
        </CardFooter>
      </>
    ),
  },
}

export const ContentOnly: Story = {
  args: {
    children: (
      <CardContent>
        <p>Et kort uten tittel, for korte beskjeder eller et sitat.</p>
      </CardContent>
    ),
  },
}
