import { computed, ref, watch, type Ref } from 'vue'

export interface HierarchicalNode {
  key: string
  disabled?: boolean
  children?: HierarchicalNode[]
}

export interface UseTreeStateOptions<T extends HierarchicalNode> {
  nodes: Ref<T[]>
  selectionMode: Ref<'none' | 'single' | 'multiple'>
  selectedKeys: Ref<string[] | undefined>
  expandedKeys: Ref<string[] | undefined>
  propagateSelection: Ref<boolean>
  matchNode: (node: T, query: string) => boolean
  onUpdateSelected: (keys: string[]) => void
  onUpdateExpanded: (keys: string[]) => void
  onNodeSelect: (node: T) => void
}

export function useTreeState<T extends HierarchicalNode>(options: UseTreeStateOptions<T>) {
  const searchQuery = ref('')
  const internalExpanded = ref<string[]>(
    options.expandedKeys.value ? [...options.expandedKeys.value] : [],
  )
  const internalSelected = ref<string[]>(
    options.selectedKeys.value ? [...options.selectedKeys.value] : [],
  )

  watch(options.expandedKeys, (val) => {
    if (val !== undefined) internalExpanded.value = [...val]
  })

  watch(options.selectedKeys, (val) => {
    if (val !== undefined) internalSelected.value = [...val]
  })

  const expandedSet = computed(
    () =>
      new Set(
        options.expandedKeys.value !== undefined
          ? options.expandedKeys.value
          : internalExpanded.value,
      ),
  )

  const selectedSet = computed(
    () =>
      new Set(
        options.selectedKeys.value !== undefined
          ? options.selectedKeys.value
          : internalSelected.value,
      ),
  )

  const collectDescendantKeys = (node: T, acc: string[] = []): string[] => {
    if (!node.children) return acc
    for (const child of node.children as T[]) {
      if (!child.disabled) {
        acc.push(child.key)
        collectDescendantKeys(child, acc)
      }
    }
    return acc
  }

  const collectAllParentKeys = (list: T[], acc: string[] = []): string[] => {
    for (const node of list) {
      if (node.children && node.children.length > 0) {
        acc.push(node.key)
        collectAllParentKeys(node.children as T[], acc)
      }
    }
    return acc
  }

  const syncAncestors = (list: T[], nextSet: Set<string>): void => {
    const walk = (node: T) => {
      if (!node.children || node.children.length === 0) return
      const children = node.children as T[]
      children.forEach(walk)

      const enabledChildren = children.filter((c) => !c.disabled)
      if (enabledChildren.length === 0) return

      const allSelected = enabledChildren.every((c) => nextSet.has(c.key))
      if (allSelected) {
        nextSet.add(node.key)
      } else {
        nextSet.delete(node.key)
      }
    }
    list.forEach(walk)
  }

  const indeterminateSet = computed(() => {
    const result = new Set<string>()
    if (options.selectionMode.value !== 'multiple' || !options.propagateSelection.value) {
      return result
    }

    const walk = (node: T): { anySelected: boolean; allSelected: boolean } => {
      const children = (node.children as T[] | undefined) ?? []
      if (children.length === 0) {
        const isSel = selectedSet.value.has(node.key)
        return { anySelected: isSel, allSelected: isSel }
      }

      const enabledChildren = children.filter((c) => !c.disabled)
      if (enabledChildren.length === 0) {
        const isSel = selectedSet.value.has(node.key)
        return { anySelected: isSel, allSelected: isSel }
      }

      let anyChildSelected = false
      let allChildrenSelected = true

      for (const child of enabledChildren) {
        const childState = walk(child)
        if (childState.anySelected) anyChildSelected = true
        if (!childState.allSelected) allChildrenSelected = false
      }

      if (anyChildSelected && !allChildrenSelected) {
        result.add(node.key)
      }

      return {
        anySelected: anyChildSelected || selectedSet.value.has(node.key),
        allSelected: allChildrenSelected && selectedSet.value.has(node.key),
      }
    }

    options.nodes.value.forEach(walk)
    return result
  })

  const filterList = (list: T[], query: string, autoExpand: Set<string>): T[] => {
    const result: T[] = []
    for (const node of list) {
      const matchesSelf = options.matchNode(node, query)
      const matchedChildren = node.children
        ? filterList(node.children as T[], query, autoExpand)
        : []
      if (matchesSelf || matchedChildren.length > 0) {
        if (matchedChildren.length > 0) autoExpand.add(node.key)
        result.push({
          ...node,
          children: matchedChildren.length > 0 ? matchedChildren : node.children,
        })
      }
    }
    return result
  }

  const filterResult = computed(() => {
    const query = searchQuery.value.trim().toLowerCase()
    if (!query) {
      return { nodes: options.nodes.value, autoExpand: new Set<string>() }
    }
    const autoExpand = new Set<string>()
    return { nodes: filterList(options.nodes.value, query, autoExpand), autoExpand }
  })

  const filteredNodes = computed(() => filterResult.value.nodes)

  const effectiveExpandedSet = computed(() => {
    if (filterResult.value.autoExpand.size === 0) return expandedSet.value
    return new Set([...expandedSet.value, ...filterResult.value.autoExpand])
  })

  const toggleExpand = (key: string) => {
    const next = new Set(expandedSet.value)
    if (next.has(key)) {
      next.delete(key)
    } else {
      next.add(key)
    }
    const arr = Array.from(next)
    internalExpanded.value = arr
    options.onUpdateExpanded(arr)
  }

  const toggleSelect = (node: T) => {
    if (node.disabled || options.selectionMode.value === 'none') return

    let next: string[]
    if (options.selectionMode.value === 'single') {
      next = selectedSet.value.has(node.key) ? [] : [node.key]
    } else {
      const set = new Set(selectedSet.value)
      const isCurrentlySelected = set.has(node.key)

      if (isCurrentlySelected) {
        set.delete(node.key)
        if (options.propagateSelection.value) {
          for (const key of collectDescendantKeys(node)) {
            set.delete(key)
          }
        }
      } else {
        set.add(node.key)
        if (options.propagateSelection.value) {
          for (const key of collectDescendantKeys(node)) {
            set.add(key)
          }
        }
      }

      if (options.propagateSelection.value) {
        syncAncestors(options.nodes.value, set)
      }

      next = Array.from(set)
    }

    internalSelected.value = next
    options.onUpdateSelected(next)
    options.onNodeSelect(node)
  }

  const expandAll = () => {
    const allKeys = collectAllParentKeys(options.nodes.value)
    internalExpanded.value = allKeys
    options.onUpdateExpanded(allKeys)
  }

  const collapseAll = () => {
    internalExpanded.value = []
    options.onUpdateExpanded([])
  }

  return {
    searchQuery,
    filteredNodes,
    effectiveExpandedSet,
    selectedSet,
    indeterminateSet,
    toggleExpand,
    toggleSelect,
    expandAll,
    collapseAll,
  }
}
