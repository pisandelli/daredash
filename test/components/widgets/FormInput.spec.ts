import { describe, it, expect, vi } from 'vitest'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import FormInput from '../../../runtime/components/widgets/Form/FormInput'
import FormSelect from '../../../runtime/components/widgets/Form/FormSelect'
import FormTextarea from '../../../runtime/components/widgets/Form/FormTextarea'
import { defineComponent, h } from 'vue'
import { useForm } from 'vee-validate'
import { flushPromises } from '@vue/test-utils'

describe('FormInput Wrapper', () => {
  it('validates fields and submits their updated values through vee-validate', async () => {
    const submitted: unknown[] = []
    const Form = defineComponent({
      setup() {
        const { handleSubmit } = useForm({
          validationSchema: {
            email: (value: string) => value?.includes('@') || 'Enter a valid email',
            status: (value: string) => !!value || 'Choose a status'
          }
        })
        const submit = handleSubmit(values => submitted.push(values))
        return () => h('form', { onSubmit: submit }, [
          h(FormInput, { name: 'email', label: 'Email' }),
          h(FormSelect, { name: 'status', label: 'Status', options: [{ label: 'Active', value: 'active' }] }),
          h('button', { type: 'submit' }, 'Submit')
        ])
      }
    })
    const wrapper = await mountSuspended(Form)
    await wrapper.find('input').trigger('blur')
    await wrapper.find('select').trigger('blur')
    await wrapper.find('form').trigger('submit')
    await flushPromises()
    expect(submitted).toHaveLength(0)
    await vi.waitFor(() => {
      expect(wrapper.text()).toContain('Enter a valid email')
      expect(wrapper.text()).toContain('Choose a status')
    })

    await wrapper.find('input').setValue('user@example.com')
    await wrapper.find('select').setValue('active')
    await wrapper.find('form').trigger('submit')
    await flushPromises()
    await vi.waitFor(() => expect(submitted).toEqual([{ email: 'user@example.com', status: 'active' }]))
  })

  it('forwards base input attrs and syncs the model value', async () => {
    const wrapper = await mountSuspended(FormInput, {
      props: {
        name: 'email',
        modelValue: 'initial@example.com'
      },
      attrs: {
        label: 'Email',
        type: 'email',
        placeholder: 'Type your email'
      }
    })

    const input = wrapper.find('input')
    expect(input.attributes('name')).toBe('email')
    expect(input.attributes('type')).toBe('email')
    expect(input.attributes('placeholder')).toBe('Type your email')
    expect((input.element as HTMLInputElement).value).toBe('initial@example.com')

    await input.setValue('updated@example.com')

    expect(wrapper.emitted('update:modelValue')).toBeTruthy()
  })

  it('renders FormInput label inside the shared field shell', async () => {
    const wrapper = await mountSuspended(FormInput, {
      props: {
        name: 'email'
      },
      attrs: {
        label: 'Email'
      }
    })

    const shell = wrapper.find('[data-field-shell]')

    expect(shell.exists()).toBe(true)
    expect(wrapper.findAll('label')).toHaveLength(1)
    expect(shell.find('label').text()).toContain('Email')
  })

  it('renders FormSelect label inside the shared field shell', async () => {
    const wrapper = await mountSuspended(FormSelect, {
      props: {
        name: 'status'
      },
      attrs: {
        label: 'Status',
        options: [{ label: 'Active', value: 'active' }]
      }
    })

    const shell = wrapper.find('[data-field-shell]')

    expect(shell.exists()).toBe(true)
    expect(wrapper.findAll('label')).toHaveLength(1)
    expect(shell.find('label').text()).toContain('Status')
  })

  it('renders FormTextarea label inside the shared field shell', async () => {
    const wrapper = await mountSuspended(FormTextarea, {
      props: {
        name: 'bio'
      },
      attrs: {
        label: 'Bio'
      }
    })

    const shell = wrapper.find('[data-field-shell]')

    expect(shell.exists()).toBe(true)
    expect(wrapper.findAll('label')).toHaveLength(1)
    expect(shell.find('label').text()).toContain('Bio')
  })
})
