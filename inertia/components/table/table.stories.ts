import type { Meta, StoryObj } from '@storybook/vue3-vite'
import { createColumnHelper } from '@tanstack/vue-table'

import Table from './index.vue'

interface Person {
  id: string
  firstName: string
  lastName: string
  age: number
  email: string
  status: 'Active' | 'Inactive' | 'Pending'
}

const personData: Person[] = [
  {
    id: '1',
    firstName: 'John',
    lastName: 'Doe',
    age: 32,
    email: 'john.doe@example.com',
    status: 'Active',
  },
  {
    id: '2',
    firstName: 'Jane',
    lastName: 'Smith',
    age: 28,
    email: 'jane.smith@example.com',
    status: 'Pending',
  },
  {
    id: '3',
    firstName: 'Bob',
    lastName: 'Johnson',
    age: 45,
    email: 'bob.johnson@example.com',
    status: 'Inactive',
  },
]

const personColumnHelper = createColumnHelper<Person>()

const personColumns = [
  personColumnHelper.accessor('firstName', {
    header: 'Prénom',
  }),
  personColumnHelper.accessor('lastName', {
    header: 'Nom',
  }),
  personColumnHelper.accessor('age', {
    header: 'Âge',
  }),
  personColumnHelper.accessor('email', {
    header: 'Email',
  }),
  personColumnHelper.accessor('status', {
    header: 'Statut',
  }),
]

const meta: Meta<typeof Table> = {
  component: Table as any,
  argTypes: {
    data: {
      control: 'object',
    },
    columns: {
      control: 'object',
    },
    options: {
      control: 'object',
    },
  },
}

export default meta

type Story = StoryObj<typeof meta>

export const PeopleTable: Story = {
  args: {
    data: personData as Person[],
    columns: personColumns,
  },
}
