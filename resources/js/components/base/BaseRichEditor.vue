<template>
  <div
    :class="[
      'overflow-hidden rounded-xl border border-gray-300 bg-white shadow-theme-xs transition-colors focus-within:border-brand-300 focus-within:ring-3 focus-within:ring-brand-500/10 dark:border-gray-700 dark:bg-gray-900 dark:focus-within:border-brand-800',
      disabled ? 'cursor-not-allowed opacity-60' : '',
      className,
    ]"
  >
    <!-- Toolbar -->
    <div
      v-if="editor && !readonly"
      class="flex flex-wrap items-center gap-1 border-b border-gray-200 bg-gray-50/80 px-2.5 py-2 dark:border-gray-800 dark:bg-white/[0.02]"
    >
      <!-- History -->
      <button
        type="button"
        title="Deshacer"
        :disabled="disabled || !editor.can().undo()"
        :class="btnClass(false)"
        @click="editor.chain().focus().undo().run()"
      >
        <Undo2 class="h-4 w-4" />
      </button>
      <button
        type="button"
        title="Rehacer"
        :disabled="disabled || !editor.can().redo()"
        :class="btnClass(false)"
        @click="editor.chain().focus().redo().run()"
      >
        <Redo2 class="h-4 w-4" />
      </button>

      <span class="mx-1 h-5 w-px bg-gray-200 dark:bg-gray-700" />

      <!-- Inline Formatting -->
      <button
        type="button"
        title="Negrita"
        :disabled="disabled"
        :class="btnClass(editor.isActive('bold'))"
        @click="editor.chain().focus().toggleBold().run()"
      >
        <Bold class="h-4 w-4" />
      </button>
      <button
        type="button"
        title="Cursiva"
        :disabled="disabled"
        :class="btnClass(editor.isActive('italic'))"
        @click="editor.chain().focus().toggleItalic().run()"
      >
        <Italic class="h-4 w-4" />
      </button>
      <button
        type="button"
        title="Subrayado"
        :disabled="disabled"
        :class="btnClass(editor.isActive('underline'))"
        @click="editor.chain().focus().toggleUnderline().run()"
      >
        <Underline class="h-4 w-4" />
      </button>
      <button
        type="button"
        title="Tachado"
        :disabled="disabled"
        :class="btnClass(editor.isActive('strike'))"
        @click="editor.chain().focus().toggleStrike().run()"
      >
        <Strikethrough class="h-4 w-4" />
      </button>
      <button
        type="button"
        title="Código inline"
        :disabled="disabled"
        :class="btnClass(editor.isActive('code'))"
        @click="editor.chain().focus().toggleCode().run()"
      >
        <Code class="h-4 w-4" />
      </button>

      <span class="mx-1 h-5 w-px bg-gray-200 dark:bg-gray-700" />

      <!-- Headings -->
      <button
        type="button"
        title="Título 1"
        :disabled="disabled"
        :class="btnClass(editor.isActive('heading', { level: 1 }))"
        @click="editor.chain().focus().toggleHeading({ level: 1 }).run()"
      >
        <Heading1 class="h-4 w-4" />
      </button>
      <button
        type="button"
        title="Título 2"
        :disabled="disabled"
        :class="btnClass(editor.isActive('heading', { level: 2 }))"
        @click="editor.chain().focus().toggleHeading({ level: 2 }).run()"
      >
        <Heading2 class="h-4 w-4" />
      </button>
      <button
        type="button"
        title="Título 3"
        :disabled="disabled"
        :class="btnClass(editor.isActive('heading', { level: 3 }))"
        @click="editor.chain().focus().toggleHeading({ level: 3 }).run()"
      >
        <Heading3 class="h-4 w-4" />
      </button>

      <span class="mx-1 h-5 w-px bg-gray-200 dark:bg-gray-700" />

      <!-- Lists & Blocks -->
      <button
        type="button"
        title="Lista con viñetas"
        :disabled="disabled"
        :class="btnClass(editor.isActive('bulletList'))"
        @click="editor.chain().focus().toggleBulletList().run()"
      >
        <List class="h-4 w-4" />
      </button>
      <button
        type="button"
        title="Lista numerada"
        :disabled="disabled"
        :class="btnClass(editor.isActive('orderedList'))"
        @click="editor.chain().focus().toggleOrderedList().run()"
      >
        <ListOrdered class="h-4 w-4" />
      </button>
      <button
        type="button"
        title="Cita"
        :disabled="disabled"
        :class="btnClass(editor.isActive('blockquote'))"
        @click="editor.chain().focus().toggleBlockquote().run()"
      >
        <Quote class="h-4 w-4" />
      </button>
      <button
        type="button"
        title="Línea divisoria"
        :disabled="disabled"
        :class="btnClass(false)"
        @click="editor.chain().focus().setHorizontalRule().run()"
      >
        <Minus class="h-4 w-4" />
      </button>

      <span class="mx-1 h-5 w-px bg-gray-200 dark:bg-gray-700" />

      <!-- Alignment -->
      <button
        type="button"
        title="Alinear izquierda"
        :disabled="disabled"
        :class="btnClass(editor.isActive({ textAlign: 'left' }))"
        @click="editor.chain().focus().setTextAlign('left').run()"
      >
        <AlignLeft class="h-4 w-4" />
      </button>
      <button
        type="button"
        title="Centrar"
        :disabled="disabled"
        :class="btnClass(editor.isActive({ textAlign: 'center' }))"
        @click="editor.chain().focus().setTextAlign('center').run()"
      >
        <AlignCenter class="h-4 w-4" />
      </button>
      <button
        type="button"
        title="Alinear derecha"
        :disabled="disabled"
        :class="btnClass(editor.isActive({ textAlign: 'right' }))"
        @click="editor.chain().focus().setTextAlign('right').run()"
      >
        <AlignRight class="h-4 w-4" />
      </button>

      <span class="mx-1 h-5 w-px bg-gray-200 dark:bg-gray-700" />

      <!-- Link -->
      <button
        type="button"
        title="Insertar enlace"
        :disabled="disabled"
        :class="btnClass(editor.isActive('link'))"
        @click="setLink"
      >
        <Link2 class="h-4 w-4" />
      </button>
      <button
        v-if="editor.isActive('link')"
        type="button"
        title="Quitar enlace"
        :disabled="disabled"
        :class="btnClass(false)"
        @click="editor.chain().focus().unsetLink().run()"
      >
        <Unlink class="h-4 w-4" />
      </button>

      <!-- Image -->
      <template v-if="enableImages">
        <BasePopover title="Insertar imagen" position="bottom-start" class-name="w-72">
          <template #trigger>
            <button
              type="button"
              title="Insertar imagen"
              :disabled="disabled"
              :class="btnClass(editor.isActive('image'))"
            >
              <ImagePlus class="h-4 w-4" />
            </button>
          </template>
          <template #default="{ close }">
            <div class="space-y-3">
              <div class="flex items-center gap-2">
                <BaseInput
                  v-model="imageUrl"
                  type="url"
                  placeholder="https://ejemplo.com/imagen.png"
                  class-name="h-9 text-xs"
                  @keydown.enter.prevent="insertImageFromUrl(close)"
                />
                <BaseButton
                  size="sm"
                  variant="primary"
                  :disabled="!imageUrl.trim()"
                  @click="insertImageFromUrl(close)"
                >
                  Insertar
                </BaseButton>
              </div>

              <div class="flex items-center gap-2">
                <span class="h-px flex-1 bg-gray-200 dark:bg-gray-800" />
                <span class="text-[11px] text-gray-400">o</span>
                <span class="h-px flex-1 bg-gray-200 dark:bg-gray-800" />
              </div>

              <BaseButton
                size="sm"
                variant="outline"
                class-name="w-full"
                @click="triggerImageUpload(close)"
              >
                <Upload class="h-3.5 w-3.5" />
                Subir desde dispositivo
              </BaseButton>
            </div>
          </template>
        </BasePopover>
        <input
          ref="fileInputRef"
          type="file"
          accept="image/*"
          class="hidden"
          @change="onImageFileSelected"
        />
      </template>

      <!-- Table Controls -->
      <template v-if="enableTables">
        <span class="mx-1 h-5 w-px bg-gray-200 dark:bg-gray-700" />
        <button
          type="button"
          title="Insertar tabla (3x3)"
          :disabled="disabled"
          :class="btnClass(editor.isActive('table'))"
          @click="
            editor.chain().focus().insertTable({ rows: 3, cols: 3, withHeaderRow: true }).run()
          "
        >
          <TableIcon class="h-4 w-4" />
        </button>

        <template v-if="editor.isActive('table')">
          <button
            type="button"
            title="Agregar columna"
            :disabled="disabled"
            :class="btnClass(false)"
            @click="editor.chain().focus().addColumnAfter().run()"
          >
            <Columns3 class="h-4 w-4" />
          </button>
          <button
            type="button"
            title="Agregar fila"
            :disabled="disabled"
            :class="btnClass(false)"
            @click="editor.chain().focus().addRowAfter().run()"
          >
            <Rows3 class="h-4 w-4" />
          </button>
          <button
            type="button"
            title="Eliminar tabla"
            :disabled="disabled"
            class="flex h-8 w-8 items-center justify-center rounded-lg text-error-500 transition-colors hover:bg-error-50 dark:hover:bg-error-500/15"
            @click="editor.chain().focus().deleteTable().run()"
          >
            <Trash2 class="h-4 w-4" />
          </button>
        </template>
      </template>
    </div>

    <!-- Editor Area -->
    <EditorContent
      :editor="editor"
      class="rich-editor-content px-4 py-3 text-sm text-gray-800 dark:text-white/90"
      :style="{ minHeight }"
    />

    <!-- Footer Status -->
    <div
      v-if="showWordCount && editor"
      class="flex items-center justify-between border-t border-gray-100 bg-gray-50/50 px-4 py-2 text-xs text-gray-400 dark:border-gray-800 dark:bg-white/[0.01] dark:text-gray-500"
    >
      <span>{{ wordCount }} palabras · {{ charCount }} caracteres</span>
      <span v-if="enableTables">Soporta tablas, enlaces y formato enriquecido</span>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, onBeforeUnmount, ref, watch } from 'vue'
import {
  AlignCenter,
  AlignLeft,
  AlignRight,
  Bold,
  Code,
  Columns3,
  Heading1,
  Heading2,
  Heading3,
  ImagePlus,
  Italic,
  Link2,
  List,
  ListOrdered,
  Minus,
  Quote,
  Redo2,
  Rows3,
  Strikethrough,
  Table as TableIcon,
  Trash2,
  Underline,
  Undo2,
  Unlink,
  Upload,
} from '@lucide/vue'
import Image from '@tiptap/extension-image'
import Placeholder from '@tiptap/extension-placeholder'
import { Table, TableCell, TableHeader, TableRow } from '@tiptap/extension-table'
import TextAlign from '@tiptap/extension-text-align'
import StarterKit from '@tiptap/starter-kit'
import { EditorContent, useEditor } from '@tiptap/vue-3'
import BaseButton from './BaseButton.vue'
import BaseInput from './BaseInput.vue'
import BasePopover from './BasePopover.vue'

const props = withDefaults(
  defineProps<{
    modelValue: string
    placeholder?: string
    minHeight?: string
    disabled?: boolean
    readonly?: boolean
    enableImages?: boolean
    enableTables?: boolean
    showWordCount?: boolean
    className?: string
  }>(),
  {
    placeholder: 'Escribe aquí tu contenido...',
    minHeight: '220px',
    disabled: false,
    readonly: false,
    enableImages: true,
    enableTables: true,
    showWordCount: true,
    className: '',
  },
)

const emit = defineEmits<{
  (e: 'update:modelValue', value: string): void
}>()

const imageUrl = ref('')
const fileInputRef = ref<HTMLInputElement | null>(null)
let closePopoverAfterUpload: (() => void) | null = null

const editor = useEditor({
  content: props.modelValue,
  editable: !props.disabled && !props.readonly,
  extensions: [
    StarterKit.configure({
      link: {
        openOnClick: false,
      },
    }),
    Placeholder.configure({
      placeholder: props.placeholder,
    }),
    TextAlign.configure({
      types: ['heading', 'paragraph'],
    }),
    ...(props.enableImages ? [Image.configure({ inline: false, allowBase64: true })] : []),
    ...(props.enableTables
      ? [Table.configure({ resizable: true }), TableRow, TableHeader, TableCell]
      : []),
  ],
  onUpdate: ({ editor: instance }) => {
    emit('update:modelValue', instance.getHTML())
  },
})

watch(
  () => props.modelValue,
  (val) => {
    if (editor.value && editor.value.getHTML() !== val) {
      editor.value.commands.setContent(val, { emitUpdate: false })
    }
  },
)

watch(
  () => [props.disabled, props.readonly],
  ([disabled, readonly]) => {
    editor.value?.setEditable(!disabled && !readonly)
  },
)

onBeforeUnmount(() => {
  editor.value?.destroy()
})

const plainText = computed(() => editor.value?.getText() ?? '')
const charCount = computed(() => plainText.value.length)
const wordCount = computed(() => {
  const trimmed = plainText.value.trim()
  return trimmed ? trimmed.split(/\s+/).length : 0
})

const setLink = () => {
  if (!editor.value) return
  const previousUrl = editor.value.getAttributes('link').href as string | undefined
  const url = window.prompt('Ingresa la URL del enlace:', previousUrl ?? 'https://')
  if (url === null) return
  if (url === '') {
    editor.value.chain().focus().extendMarkRange('link').unsetLink().run()
    return
  }
  editor.value.chain().focus().extendMarkRange('link').setLink({ href: url }).run()
}

const insertImageFromUrl = (close: () => void) => {
  const url = imageUrl.value.trim()
  if (!url || !editor.value) return
  editor.value.chain().focus().setImage({ src: url }).run()
  imageUrl.value = ''
  close()
}

const triggerImageUpload = (close: () => void) => {
  closePopoverAfterUpload = close
  fileInputRef.value?.click()
}

const onImageFileSelected = (event: Event) => {
  const input = event.target as HTMLInputElement
  const file = input.files?.[0]
  if (!file || !editor.value) return

  const reader = new FileReader()
  reader.onload = () => {
    const result = typeof reader.result === 'string' ? reader.result : ''
    if (result) {
      editor.value?.chain().focus().setImage({ src: result, alt: file.name }).run()
    }
    closePopoverAfterUpload?.()
    closePopoverAfterUpload = null
  }
  reader.readAsDataURL(file)
  input.value = ''
}

const btnClass = (active: boolean) => [
  'flex h-8 w-8 items-center justify-center rounded-lg transition-colors disabled:cursor-not-allowed disabled:opacity-35',
  active
    ? 'bg-brand-50 text-brand-600 dark:bg-brand-500/20 dark:text-brand-400'
    : 'text-gray-600 hover:bg-gray-200/70 hover:text-gray-900 dark:text-gray-400 dark:hover:bg-white/10 dark:hover:text-white',
]
</script>

<style scoped>
.rich-editor-content :deep(.tiptap) {
  outline: none;
  min-height: inherit;
}

.rich-editor-content :deep(.tiptap p.is-editor-empty:first-child::before) {
  content: attr(data-placeholder);
  float: left;
  height: 0;
  pointer-events: none;
  color: #9ca3af;
}

.rich-editor-content :deep(.tiptap h1) {
  font-size: 1.5rem;
  font-weight: 700;
  margin: 0.75rem 0 0.5rem;
}

.rich-editor-content :deep(.tiptap h2) {
  font-size: 1.25rem;
  font-weight: 600;
  margin: 0.75rem 0 0.5rem;
}

.rich-editor-content :deep(.tiptap h3) {
  font-size: 1.05rem;
  font-weight: 600;
  margin: 0.5rem 0 0.35rem;
}

.rich-editor-content :deep(.tiptap p) {
  margin: 0.4rem 0;
  line-height: 1.6;
}

.rich-editor-content :deep(.tiptap ul) {
  list-style-type: disc;
  padding-left: 1.5rem;
  margin: 0.5rem 0;
}

.rich-editor-content :deep(.tiptap ol) {
  list-style-type: decimal;
  padding-left: 1.5rem;
  margin: 0.5rem 0;
}

.rich-editor-content :deep(.tiptap blockquote) {
  border-left: 3px solid #465fff;
  padding-left: 1rem;
  margin: 0.75rem 0;
  color: #6b7280;
  font-style: italic;
}

.rich-editor-content :deep(.tiptap code) {
  background: rgba(70, 95, 255, 0.1);
  color: #465fff;
  border-radius: 0.3rem;
  padding: 0.1rem 0.35rem;
  font-size: 0.85em;
}

.rich-editor-content :deep(.tiptap a) {
  color: #465fff;
  text-decoration: underline;
}

.rich-editor-content :deep(.tiptap hr) {
  border-top: 1px solid #e5e7eb;
  margin: 1rem 0;
}

.rich-editor-content :deep(.tiptap table) {
  width: 100%;
  border-collapse: collapse;
  margin: 0.75rem 0;
  table-layout: fixed;
  overflow: hidden;
}

.rich-editor-content :deep(.tiptap th),
.rich-editor-content :deep(.tiptap td) {
  border: 1px solid #d1d5db;
  padding: 0.5rem 0.75rem;
  vertical-align: top;
}

.rich-editor-content :deep(.tiptap th) {
  background-color: rgba(148, 163, 184, 0.12);
  font-weight: 600;
  text-align: left;
}

.rich-editor-content :deep(.tiptap img) {
  max-width: 100%;
  height: auto;
  border-radius: 0.75rem;
  margin: 0.75rem 0;
  display: block;
}

.rich-editor-content :deep(.tiptap img.ProseMirror-selectednode) {
  outline: 2px solid #465fff;
  outline-offset: 2px;
}
</style>
