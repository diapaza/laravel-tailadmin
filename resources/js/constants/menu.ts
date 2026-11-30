import type { MenuGroup } from '@/types'
import {
  GridIcon,
  CalenderIcon,
  UserCircleIcon,
  PieChartIcon,
  PageIcon,
  TableIcon,
  ListIcon,
  PlugInIcon,
  SettingsIcon,
} from '@/icons'
import BoxCubeIcon from '@/icons/BoxCubeIcon.vue'

export const menuGroups: MenuGroup[] = [
  {
    title: 'Menu',
    items: [
      {
        icon: GridIcon,
        name: 'Dashboard',
        subItems: [{ name: 'Ecommerce', path: '/', pro: false }],
      },
      {
        icon: CalenderIcon,
        name: 'Calendar',
        path: '/calendar',
        badge: 3,
        badgeColor: 'primary',
      },
      {
        icon: UserCircleIcon,
        name: 'User Profile',
        path: '/profile',
      },
      {
        icon: SettingsIcon,
        name: 'Configuration',
        path: '/configuration',
      },
      {
        name: 'Forms',
        icon: ListIcon,
        subItems: [
          { name: 'Form Elements', path: '/form-elements', pro: false },
          { name: 'Form Stepper', path: '/form-stepper', pro: false },
        ],
      },
      {
        name: 'Tables',
        icon: TableIcon,
        badgeColor: 'info',
        subItems: [
          { name: 'Basic Tables', path: '/basic-tables', pro: false },
          { name: 'Data Tables', path: '/data-tables', pro: false, badge: 12, badgeColor: 'info' },
        ],
      },
      {
        name: 'Pages',
        icon: PageIcon,
        subItems: [
          { name: 'Blank Page', path: '/blank', pro: false },
          { name: '404 Page', path: '/error-404', pro: false },
        ],
      },
    ],
  },
  {
    title: 'Others',
    items: [
      {
        icon: PieChartIcon,
        name: 'Charts',
        subItems: [
          { name: 'Line Chart', path: '/line-chart', pro: false },
          { name: 'Bar Chart', path: '/bar-chart', pro: false },
        ],
      },
      {
        icon: BoxCubeIcon,
        name: 'Ui Elements',
        subItems: [
          { name: 'Alerts', path: '/alerts', pro: false, badge: 5, badgeColor: 'error' },
          { name: 'Avatars', path: '/avatars', pro: false },
          { name: 'Badge', path: '/badge', pro: false },
          { name: 'Buttons', path: '/buttons', pro: false },
          { name: 'Images', path: '/images', pro: false },
          { name: 'Videos', path: '/videos', pro: false },
          { name: 'Modal', path: '/modal', pro: false },
          { name: 'Dialogs', path: '/dialogs', pro: false },
          { name: 'Toasts', path: '/toasts', pro: false },
          { name: 'MeterGroup', path: '/meter-group', pro: false },
          { name: 'Progress', path: '/progress', pro: false },
          { name: 'ContextMenu', path: '/context-menu', pro: false },
          { name: 'Tabs', path: '/tabs', pro: false },
          { name: 'Tree', path: '/tree', pro: false },
          { name: 'TreeTable', path: '/tree-table', pro: false },
          { name: 'Interactive Map 2D', path: '/interactive-map', pro: false },
          { name: 'Timeline', path: '/timeline', pro: false },
          { name: 'PDF Viewer', path: '/pdf-viewer', pro: false },
          { name: 'PickList', path: '/pick-list', pro: false },
          { name: 'Drawer', path: '/drawer', pro: false },
          { name: 'Accordion', path: '/accordion', pro: false },
          { name: 'Tooltips & Popovers', path: '/tooltips-popovers', pro: false },
          { name: 'Navigation & Utilities', path: '/navigation-utilities', pro: false },
          { name: 'Kanban Board', path: '/kanban', pro: false },
        ],
      },
      {
        icon: PlugInIcon,
        name: 'Authentication',
        subItems: [
          { name: 'Signin', path: '/signin', pro: false },
          { name: 'Signup', path: '/signup', pro: false },
        ],
      },
    ],
  },
]
