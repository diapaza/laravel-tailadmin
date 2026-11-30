<template>
  <AdminLayout>
    <PageBreadcrumb :page-title="currentPageTitle" />
    <div class="grid grid-cols-1 gap-6 sm:grid-cols-2">
      <div class="space-y-6">
        <ComponentCard title="Default Inputs">
          <DefaultInputs />
        </ComponentCard>
        <ComponentCard title="Select Inputs">
          <SelectInput />
        </ComponentCard>
        <ComponentCard title="Select Search">
          <SelectSearch />
        </ComponentCard>
        <ComponentCard title="Textarea Input">
          <TextArea />
        </ComponentCard>
        <ComponentCard title="Inputs States">
          <InputState />
        </ComponentCard>
        <ComponentCard title="Switches & Rating">
          <ToggleSwitchDemo />
        </ComponentCard>
      </div>
      <div class="space-y-6">
        <ComponentCard title="Inputs Group">
          <InputGroup />
        </ComponentCard>
        <ComponentCard title="Advanced Inputs (Slider, Number, Tags, Color)">
          <AdvancedInputsDemo />
        </ComponentCard>
        <ComponentCard title="File Input">
          <div>
            <BaseLabel label="Upload file" />
            <BaseFileInput />
          </div>
        </ComponentCard>
        <ComponentCard title="Checkboxes">
          <CheckboxInput />
        </ComponentCard>
        <ComponentCard title="OTP Input">
          <OtpInputDemo />
        </ComponentCard>
        <ComponentCard title="Dropzone">
          <BaseDropzone />
        </ComponentCard>
      </div>
    </div>

    <div class="mt-6">
      <ComponentCard
        title="Rich Text Editor"
        desc="Editor enriquecido con formato, listas, alineación, enlaces y tablas editables."
      >
        <RichEditorDemo />
      </ComponentCard>
    </div>
  </AdminLayout>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import AdminLayout from '@/components/layout/AdminLayout.vue'
import BaseDropzone from '@/components/base/BaseDropzone.vue'
import BaseFileInput from '@/components/base/BaseFileInput.vue'
import BaseLabel from '@/components/base/BaseLabel.vue'
import ComponentCard from '@/components/shared/ComponentCard.vue'
import PageBreadcrumb from '@/components/shared/PageBreadcrumb.vue'
import AdvancedInputsDemo from '@/components/demos/forms/AdvancedInputsDemo.vue'
import CheckboxInput from '@/components/demos/forms/CheckboxInput.vue'
import DefaultInputs from '@/components/demos/forms/DefaultInputs.vue'
import InputGroup from '@/components/demos/forms/InputGroup.vue'
import InputState from '@/components/demos/forms/InputState.vue'
import OtpInputDemo from '@/components/demos/forms/OtpInputDemo.vue'
import RichEditorDemo from '@/components/demos/forms/RichEditorDemo.vue'
import SelectInput from '@/components/demos/forms/SelectInput.vue'
import SelectSearch from '@/components/demos/forms/SelectSearch.vue'
import TextArea from '@/components/demos/forms/TextArea.vue'
import ToggleSwitchDemo from '@/components/demos/forms/ToggleSwitchDemo.vue'

const currentPageTitle = ref('Form Elements')
</script>
