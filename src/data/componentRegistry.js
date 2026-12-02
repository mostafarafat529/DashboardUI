/**
 * Component metadata + source registry.
 *
 * Source code is imported with Vite's `?raw` suffix directly from the real
 * component files. The code shown in the library therefore always matches
 * the implementation — there is no duplicated or fabricated example source.
 */
import buttonSrc from '../components/ui/Button.jsx?raw'
import cardSrc from '../components/ui/Card.jsx?raw'
import badgeSrc from '../components/ui/Badge.jsx?raw'
import formsSrc from '../components/ui/Forms.jsx?raw'
import feedbackSrc from '../components/ui/Feedback.jsx?raw'
import overlaySrc from '../components/ui/Overlay.jsx?raw'
import navigationSrc from '../components/ui/Navigation.jsx?raw'
import displaySrc from '../components/ui/Display.jsx?raw'
import tableSrc from '../components/ui/DataTable.jsx?raw'
import codeSrc from '../components/ui/CodeBlock.jsx?raw'
import componentsCss from '../styles/components.css?raw'

/** Shared stylesheet source — shown in the "Styles" tab of the code viewer. */
export const STYLE_SOURCE = { filename: 'styles/components.css', code: componentsCss, language: 'css' }

const define = (data) => ({
  type: 'display',
  style: 'solid',
  hasCode: true,
  variants: ['Default'],
  dependencies: ['react', 'nova-ui styles'],
  props: [],
  ...data,
})

export const COMPONENTS = [
  /* ---------------- Buttons ---------------- */
  define({
    id: 'button', name: 'Button', category: 'Buttons', type: 'action', preview: 'buttons',
    description: 'Versatile button with variants, sizes, shapes, icons and loading state.',
    source: buttonSrc, sourceFile: 'components/ui/Button.jsx',
    usage: `import { Button } from './components/ui'\n\n<Button variant="primary">Primary</Button>\n<Button variant="outline" icon={<Plus size={16} />}>Add item</Button>`,
    variants: ['Primary', 'Secondary', 'Outline', 'Ghost', 'Destructive', 'Link'],
    props: [
      { name: 'variant', type: 'string', default: 'primary', description: 'primary | secondary | outline | ghost | destructive | link' },
      { name: 'size', type: 'string', default: 'md', description: 'sm | md | lg' },
      { name: 'shape', type: 'string', default: '—', description: 'pill | icon | square' },
      { name: 'loading', type: 'boolean', default: 'false', description: 'Shows a spinner and disables interaction' },
      { name: 'icon / iconRight', type: 'ReactNode', default: '—', description: 'Icon rendered before / after the label' },
    ],
  }),
  define({
    id: 'icon-button', name: 'Icon Button', category: 'Buttons', type: 'action', style: 'minimal', preview: 'icon-buttons',
    description: 'Compact circular button for icon-only actions with an accessible label.',
    source: buttonSrc, sourceFile: 'components/ui/Button.jsx',
    usage: `import { IconButton } from './components/ui'\nimport { Bell } from 'lucide-react'\n\n<IconButton label="Notifications" icon={<Bell size={18} />} />`,
    variants: ['Ghost', 'Primary', 'Outline'],
    props: [{ name: 'label', type: 'string', default: '—', description: 'Accessible label (required)' }],
  }),
  define({
    id: 'loading-button', name: 'Loading Button', category: 'Buttons', type: 'action', preview: 'loading-button',
    description: 'Button with an inline spinner and automatic click suppression.',
    source: buttonSrc, sourceFile: 'components/ui/Button.jsx',
    usage: `<Button loading={isSaving} onClick={save}>\n  {isSaving ? 'Saving…' : 'Save changes'}\n</Button>`,
    variants: ['Loading', 'Disabled'],
  }),
  define({
    id: 'spinner', name: 'Spinner', category: 'Loaders', type: 'feedback', style: 'minimal', preview: 'spinners',
    description: 'Accessible CSS loading indicator in three sizes.',
    source: buttonSrc, sourceFile: 'components/ui/Button.jsx',
    usage: `import { Spinner } from './components/ui'\n\n<Spinner />\n<Spinner size="lg" />`,
    variants: ['Small', 'Medium', 'Large'],
  }),

  /* ---------------- Cards ---------------- */
  define({
    id: 'card', name: 'Basic Card', category: 'Cards', preview: 'card-basic',
    description: 'Surface container with optional header, body and footer slots.',
    source: cardSrc, sourceFile: 'components/ui/Card.jsx',
    usage: `import { Card, CardHeader, CardBody } from './components/ui'\n\n<Card hover>\n  <CardHeader title="Project status" subtitle="Updated 2 hours ago" />\n  <CardBody>Everything is on track.</CardBody>\n</Card>`,
    props: [
      { name: 'hover', type: 'boolean', default: 'false', description: 'Elevates on hover' },
      { name: 'interactive', type: 'boolean', default: 'false', description: 'Adds cursor and active border' },
    ],
  }),
  define({
    id: 'stats-card', name: 'Statistics Card', category: 'Cards', preview: 'card-stats',
    description: 'Metric card with icon, trend indicator and mini sparkline.',
    source: cardSrc, sourceFile: 'components/ui/Card.jsx',
    usage: `<Card className="stat-card">\n  <div className="stat-top">…</div>\n  <div className="stat-value">$84,254</div>\n</Card>`,
    variants: ['Up', 'Down'],
  }),
  define({
    id: 'profile-card', name: 'Profile Card', category: 'Cards', preview: 'card-profile',
    description: 'User summary with avatar, role and quick actions.',
    source: cardSrc, sourceFile: 'components/ui/Card.jsx',
    usage: `<Card>\n  <CardBody className="flex items-center gap-3">\n    <Avatar name="Alex Morgan" status />\n    <div><strong>Alex Morgan</strong><p>Administrator</p></div>\n  </CardBody>\n</Card>`,
  }),
  define({
    id: 'feature-card', name: 'Feature Card', category: 'Cards', preview: 'card-feature',
    description: 'Feature highlight with icon, heading and supporting copy.',
    source: cardSrc, sourceFile: 'components/ui/Card.jsx',
    usage: `<Card hover className="feature-card">\n  <span className="feature-icon"><Zap /></span>\n  <h3>Lightning fast</h3>\n  <p>Built for modern workflows.</p>\n</Card>`,
  }),

  /* ---------------- Forms & inputs ---------------- */
  define({
    id: 'input', name: 'Text Input', category: 'Inputs', type: 'form', preview: 'input-text',
    description: 'Labelled text field with icon, suffix, hint and error support.',
    source: formsSrc, sourceFile: 'components/ui/Forms.jsx',
    usage: `import { Field, Input } from './components/ui'\n\n<Field label="Full name" required>\n  <Input placeholder="Alex Morgan" icon={<User size={16} />} />\n</Field>`,
    variants: ['Default', 'With icon', 'Error', 'Disabled'],
    props: [
      { name: 'icon', type: 'ReactNode', default: '—', description: 'Icon shown at the start of the field' },
      { name: 'suffix', type: 'ReactNode', default: '—', description: 'Adornment shown at the end' },
      { name: 'error', type: 'string', default: '—', description: 'Applies invalid styling' },
    ],
  }),
  define({
    id: 'textarea', name: 'Textarea', category: 'Inputs', type: 'form', preview: 'textarea',
    description: 'Resizable multi-line text field.',
    source: formsSrc, sourceFile: 'components/ui/Forms.jsx',
    usage: `<Field label="Description">\n  <Textarea placeholder="Write something…" rows={4} />\n</Field>`,
  }),
  define({
    id: 'select', name: 'Select', category: 'Inputs', type: 'form', preview: 'select',
    description: 'Native select with custom chevron and string or object options.',
    source: formsSrc, sourceFile: 'components/ui/Forms.jsx',
    usage: `<Select\n  value={role}\n  onChange={(e) => setRole(e.target.value)}\n  options={[{ value: 'admin', label: 'Administrator' }, { value: 'editor', label: 'Editor' }]}\n/>`,
  }),
  define({
    id: 'search-input', name: 'Search Input', category: 'Inputs', type: 'form', preview: 'search-input',
    description: 'Search field with icon and clear button.',
    source: formsSrc, sourceFile: 'components/ui/Forms.jsx',
    usage: `<SearchInput\n  value={query}\n  onChange={setQuery}\n  placeholder="Search users…"\n  onClear={() => setQuery('')}\n/>`,
  }),
  define({
    id: 'password-input', name: 'Password Input', category: 'Inputs', type: 'form', preview: 'password-input',
    description: 'Password field with accessible show / hide toggle.',
    source: formsSrc, sourceFile: 'components/ui/Forms.jsx',
    usage: `<Field label="Password" required>\n  <PasswordInput placeholder="Enter your password" />\n</Field>`,
  }),
  define({
    id: 'checkbox', name: 'Checkbox', category: 'Forms', type: 'form', preview: 'checkbox',
    description: 'Styled checkbox with keyboard focus support.',
    source: formsSrc, sourceFile: 'components/ui/Forms.jsx',
    usage: `<Checkbox label="I agree to the terms" checked={agreed} onChange={(e) => setAgreed(e.target.checked)} />`,
  }),
  define({
    id: 'radio', name: 'Radio', category: 'Forms', type: 'form', preview: 'radio',
    description: 'Styled radio button for single-choice groups.',
    source: formsSrc, sourceFile: 'components/ui/Forms.jsx',
    usage: `<Radio name="plan" label="Starter" value="starter" checked={plan === 'starter'} onChange={onChange} />`,
  }),
  define({
    id: 'switch', name: 'Switch', category: 'Forms', type: 'form', preview: 'switch',
    description: 'Accessible toggle switch with optional description.',
    source: formsSrc, sourceFile: 'components/ui/Forms.jsx',
    usage: `<Switch\n  label="Email notifications"\n  description="Receive weekly summaries"\n  checked={enabled}\n  onChange={(e) => setEnabled(e.target.checked)}\n/>`,
  }),
  define({
    id: 'file-upload', name: 'File Upload', category: 'Forms', type: 'form', preview: 'file-upload',
    description: 'Drag-and-drop file area with click-to-browse fallback.',
    source: formsSrc, sourceFile: 'components/ui/Forms.jsx',
    usage: `<FileUpload accept="image/*" multiple onFiles={(files) => console.log(files)} />`,
  }),
  define({
    id: 'segmented', name: 'Segmented Control', category: 'Navigation', type: 'navigation', preview: 'segmented',
    description: 'Compact single-choice control for switching views.',
    source: formsSrc, sourceFile: 'components/ui/Forms.jsx',
    usage: `<Segmented\n  value={view}\n  onChange={setView}\n  options={['Day', 'Week', 'Month']}\n/>`,
  }),

  /* ---------------- Alerts & feedback ---------------- */
  define({
    id: 'alert', name: 'Alert', category: 'Alerts', type: 'feedback', preview: 'alerts',
    description: 'Contextual feedback messages with four semantic variants.',
    source: feedbackSrc, sourceFile: 'components/ui/Feedback.jsx',
    usage: `import { Alert } from './components/ui'\n\n<Alert variant="success" title="Saved">\n  Your changes were saved successfully.\n</Alert>`,
    variants: ['Success', 'Error', 'Warning', 'Info', 'Dismissible'],
  }),
  define({
    id: 'toast', name: 'Toast', category: 'Notifications', type: 'feedback', preview: 'toast',
    description: 'Global toast notifications driven by UIContext with auto-dismiss.',
    source: feedbackSrc, sourceFile: 'components/ui/Feedback.jsx',
    usage: `const { toast } = useUI()\n\ntoast('User created successfully', 'success')\ntoast('Could not save changes', 'error', 'Error')`,
    variants: ['Success', 'Error', 'Warning', 'Info'],
  }),
  define({
    id: 'progress', name: 'Progress Bar', category: 'Loaders', type: 'feedback', preview: 'progress',
    description: 'Animated progress indicator with semantic variants.',
    source: feedbackSrc, sourceFile: 'components/ui/Feedback.jsx',
    usage: `<Progress value={72} showLabel />\n<Progress value={45} variant="success" />`,
  }),
  define({
    id: 'skeleton', name: 'Skeleton Loader', category: 'Loaders', type: 'feedback', preview: 'skeleton',
    description: 'Shimmer placeholders for content that is still loading.',
    source: feedbackSrc, sourceFile: 'components/ui/Feedback.jsx',
    usage: `<Skeleton width="60%" height={16} />\n<SkeletonCard lines={3} />`,
  }),
  define({
    id: 'empty-state', name: 'Empty State', category: 'Empty States', type: 'feedback', preview: 'empty-state',
    description: 'Friendly placeholder for empty lists and search results.',
    source: feedbackSrc, sourceFile: 'components/ui/Feedback.jsx',
    usage: `<EmptyState\n  icon={Inbox}\n  title="No messages yet"\n  description="New messages will appear here."\n  action="Compose"\n  onAction={compose}\n/>`,
  }),

  /* ---------------- Overlays ---------------- */
  define({
    id: 'modal', name: 'Modal Dialog', category: 'Dialogs', type: 'overlay', preview: 'modal',
    description: 'Accessible centered dialog with focus-safe overlay and scroll lock.',
    source: overlaySrc, sourceFile: 'components/ui/Overlay.jsx',
    usage: `<Modal\n  open={open}\n  onClose={() => setOpen(false)}\n  title="Edit profile"\n  footer={<Button onClick={save}>Save</Button>}\n>\n  <Field label="Name"><Input /></Field>\n</Modal>`,
    variants: ['Small', 'Medium', 'Large'],
  }),
  define({
    id: 'confirm-dialog', name: 'Confirmation Dialog', category: 'Dialogs', type: 'overlay', preview: 'confirm-dialog',
    description: 'Destructive-action confirmation with cancel and confirm buttons.',
    source: overlaySrc, sourceFile: 'components/ui/Overlay.jsx',
    usage: `<ConfirmDialog\n  open={confirming}\n  title="Delete user?"\n  message="This action cannot be undone."\n  confirmLabel="Delete"\n  onConfirm={removeUser}\n  onClose={() => setConfirming(false)}\n/>`,
  }),
  define({
    id: 'drawer', name: 'Side Drawer', category: 'Dialogs', type: 'overlay', preview: 'drawer',
    description: 'Slide-in panel for forms, details and settings.',
    source: overlaySrc, sourceFile: 'components/ui/Overlay.jsx',
    usage: `<Drawer open={open} onClose={close} title="Filters">\n  <FilterFields />\n</Drawer>`,
    variants: ['Right', 'Left'],
  }),
  define({
    id: 'dropdown', name: 'Dropdown Menu', category: 'Dropdowns', type: 'navigation', preview: 'dropdown',
    description: 'Click-outside aware menu with keyboard dismissal.',
    source: overlaySrc, sourceFile: 'components/ui/Overlay.jsx',
    usage: `<Dropdown trigger={({ toggle }) => (\n  <Button variant="outline" onClick={toggle}>Options</Button>\n)}>\n  <button className="dropdown-item">Edit</button>\n  <button className="dropdown-item danger">Delete</button>\n</Dropdown>`,
  }),

  /* ---------------- Navigation ---------------- */
  define({
    id: 'tabs', name: 'Tabs', category: 'Navigation', type: 'navigation', preview: 'tabs',
    description: 'Controlled or uncontrolled tabbed navigation with optional content.',
    source: navigationSrc, sourceFile: 'components/ui/Navigation.jsx',
    usage: `<Tabs\n  items={[\n    { value: 'overview', label: 'Overview', content: <Overview /> },\n    { value: 'activity', label: 'Activity', content: <Activity /> },\n  ]}\n/>`,
    variants: ['Line', 'Pill'],
  }),
  define({
    id: 'pagination', name: 'Pagination', category: 'Navigation', type: 'navigation', preview: 'pagination',
    description: 'Page navigation with ellipsis and range information.',
    source: navigationSrc, sourceFile: 'components/ui/Navigation.jsx',
    usage: `<Pagination\n  page={page}\n  pageSize={10}\n  total={120}\n  onPageChange={setPage}\n/>`,
  }),
  define({
    id: 'breadcrumbs', name: 'Breadcrumbs', category: 'Navigation', type: 'navigation', preview: 'breadcrumbs',
    description: 'Hierarchical location trail with router links.',
    source: navigationSrc, sourceFile: 'components/ui/Navigation.jsx',
    usage: `<Breadcrumbs items={[\n  { label: 'Dashboard', to: '/dashboard' },\n  { label: 'Users' },\n]} />`,
  }),
  define({
    id: 'stepper', name: 'Stepper', category: 'Navigation', type: 'navigation', preview: 'stepper',
    description: 'Horizontal progress indicator for multi-step flows.',
    source: navigationSrc, sourceFile: 'components/ui/Navigation.jsx',
    usage: `<Stepper\n  steps={[{ label: 'Account' }, { label: 'Profile' }, { label: 'Done' }]}\n  current={1}\n/>`,
  }),

  /* ---------------- Data display ---------------- */
  define({
    id: 'badge', name: 'Badge', category: 'Badges', preview: 'badges',
    description: 'Compact status label with semantic colors and optional dot.',
    source: badgeSrc, sourceFile: 'components/ui/Badge.jsx',
    usage: `<Badge variant="success" dot>Active</Badge>\n<Badge variant="danger">Overdue</Badge>`,
    variants: ['Neutral', 'Primary', 'Success', 'Warning', 'Danger', 'Info'],
  }),
  define({
    id: 'avatar', name: 'Avatar', category: 'Avatars', preview: 'avatars',
    description: 'Image or initials based user avatar with presence indicator.',
    source: badgeSrc, sourceFile: 'components/ui/Badge.jsx',
    usage: `<Avatar name="Alex Morgan" size="md" status />\n<Avatar src="/photo.jpg" name="Alex Morgan" />`,
    variants: ['XS', 'SM', 'MD', 'LG', 'XL'],
  }),
  define({
    id: 'avatar-group', name: 'Avatar Group', category: 'Avatars', preview: 'avatar-group',
    description: 'Overlapping avatar stack with overflow counter.',
    source: badgeSrc, sourceFile: 'components/ui/Badge.jsx',
    usage: `<AvatarGroup\n  items={[{ name: 'Alex Morgan' }, { name: 'Mary Greer' }]}\n  max={3}\n/>`,
  }),
  define({
    id: 'tooltip', name: 'Tooltip', category: 'Navigation', type: 'navigation', style: 'minimal', preview: 'tooltip',
    description: 'Hover and focus accessible hint label.',
    source: displaySrc, sourceFile: 'components/ui/Display.jsx',
    usage: `<Tooltip label="Add member">\n  <Button shape="icon">+</Button>\n</Tooltip>`,
  }),
  define({
    id: 'accordion', name: 'Accordion', category: 'Cards', preview: 'accordion',
    description: 'Collapsible content sections with single or multi expand.',
    source: displaySrc, sourceFile: 'components/ui/Display.jsx',
    usage: `<Accordion items={[\n  { title: 'What is Nova UI?', content: 'A component library.' },\n  { title: 'Is it free?', content: 'Yes, open source.' },\n]} />`,
  }),
  define({
    id: 'timeline', name: 'Timeline', category: 'Navigation', preview: 'timeline',
    description: 'Vertical activity timeline with status-colored markers.',
    source: displaySrc, sourceFile: 'components/ui/Display.jsx',
    usage: `<Timeline items={[\n  { time: 'Today', title: 'Order shipped', variant: 'success' },\n  { time: 'Yesterday', title: 'Payment received' },\n]} />`,
  }),
  define({
    id: 'rating', name: 'Rating', category: 'Forms', type: 'form', style: 'minimal', preview: 'rating',
    description: 'Interactive star rating with read-only mode.',
    source: displaySrc, sourceFile: 'components/ui/Display.jsx',
    usage: `<Rating value={rating} onChange={setRating} />\n<Rating value={4} readOnly />`,
  }),
  define({
    id: 'notification-list', name: 'Notification List', category: 'Notifications', type: 'feedback', preview: 'notification-list',
    description: 'Read state, mark-all and delete actions for notification feeds.',
    source: displaySrc, sourceFile: 'components/ui/Display.jsx',
    usage: `import { NotificationList } from './components/ui'\n\n<NotificationList limit={5} />`,
  }),

  /* ---------------- Data ---------------- */
  define({
    id: 'data-table', name: 'Data Table', category: 'Tables', type: 'data', preview: 'data-table',
    description: 'Searchable, sortable, paginated table with row selection and bulk actions.',
    source: tableSrc, sourceFile: 'components/ui/DataTable.jsx',
    usage: `<DataTable\n  columns={[\n    { key: 'name', header: 'Name', sortable: true },\n    { key: 'email', header: 'Email' },\n  ]}\n  rows={users}\n  selectable\n  pageSize={5}\n/>`,
    variants: ['Selection', 'Bulk actions', 'Loading', 'Empty state'],
    props: [
      { name: 'columns', type: 'Array', default: '[]', description: 'Column definitions with key, header and optional render' },
      { name: 'rows', type: 'Array', default: '[]', description: 'Array of row objects' },
      { name: 'selectable', type: 'boolean', default: 'false', description: 'Enables row checkboxes and bulk bar' },
      { name: 'pageSize', type: 'number', default: '5', description: 'Rows per page' },
    ],
    dependencies: ['react', 'lucide-react', 'nova-ui styles'],
  }),
  define({
    id: 'code-block', name: 'Code Block', category: 'Navigation', type: 'data', preview: 'code-block',
    description: 'Dark code viewer with syntax tokens, line numbers and copy feedback.',
    source: codeSrc, sourceFile: 'components/ui/CodeBlock.jsx',
    usage: `<CodeBlock\n  language="jsx"\n  filename="Button.jsx"\n  code={sourceFromRegistry}\n/>`,
    dependencies: ['react', 'lucide-react', 'utils/highlight.js'],
  }),
]

export const COMPONENT_INDEX = COMPONENTS.map(({ id, name, category }) => ({ id, name, category }))

export const COMPONENT_CATEGORIES = [...new Set(COMPONENTS.map((c) => c.category))].sort()

export function getComponent(id) {
  return COMPONENTS.find((component) => component.id === id)
}
