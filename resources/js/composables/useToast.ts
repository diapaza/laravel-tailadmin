import { toast, type ExternalToast } from 'vue-sonner'

export function useToast() {
  return {
    show: (message: string, options?: ExternalToast) => toast(message, options),
    success: (message: string, options?: ExternalToast) => toast.success(message, options),
    error: (message: string, options?: ExternalToast) => toast.error(message, options),
    warning: (message: string, options?: ExternalToast) => toast.warning(message, options),
    info: (message: string, options?: ExternalToast) => toast.info(message, options),
    loading: (message: string, options?: ExternalToast) => toast.loading(message, options),
    promise: toast.promise,
    dismiss: (id?: string | number) => toast.dismiss(id),
  }
}
