'use client';

import { useEffect, useState, type FormEvent } from 'react';
import { FiDollarSign, FiGlobe, FiMail, FiUser } from 'react-icons/fi';
import { PageHeader } from '@/components/shared';
import {
  Autocomplete,
  Button,
  Card,
  Checkbox,
  DatePicker,
  DateRangePicker,
  DateTimePicker,
  Divider,
  Input,
  RadioGroup,
  Select,
  Switch,
  Textarea,
  TimePicker,
  useToast,
  type DateRangeValue,
} from '@/components/ui';
import type { SelectOption } from '@/types/common';

const ROLE_OPTIONS: SelectOption[] = [
  { label: 'Administrator', value: 'admin', description: 'Full workspace control' },
  { label: 'UI Architect', value: 'architect', description: 'Design system & layouts' },
  { label: 'Developer', value: 'developer', description: 'Module implementation' },
  { label: 'Viewer', value: 'viewer', description: 'Read-only access' },
];

const TAG_OPTIONS: SelectOption[] = [
  { label: 'React', value: 'react' },
  { label: 'TypeScript', value: 'typescript' },
  { label: 'SCSS', value: 'scss' },
  { label: 'TanStack Table', value: 'table' },
  { label: 'TanStack Router', value: 'router' },
  { label: 'Accessibility', value: 'a11y' },
];

const COUNTRY_OPTIONS: SelectOption[] = [
  { label: 'United States', value: 'us', description: 'North America (UTC-5)' },
  { label: 'Germany', value: 'de', description: 'Europe (UTC+1)' },
  { label: 'United Kingdom', value: 'uk', description: 'Europe (UTC+0)' },
  { label: 'Japan', value: 'jp', description: 'Asia (UTC+9)' },
  { label: 'India', value: 'in', description: 'Asia (UTC+5:30)' },
  { label: 'Canada', value: 'ca', description: 'North America (UTC-5)' },
];

export default function FormsDemoPage() {
  const { showToast } = useToast();

  const [fullName, setFullName] = useState('Alex Morgan');
  const [email, setEmail] = useState('');
  const [role, setRole] = useState<string>('architect');
  const [skills, setSkills] = useState<string[]>(['react', 'typescript']);
  const [country, setCountry] = useState('us');
  const [plan, setPlan] = useState('pro');
  const [agreeTerms, setAgreeTerms] = useState(true);
  const [emailAlerts, setEmailAlerts] = useState(true);
  const [singleDate, setSingleDate] = useState<Date | null>(null);
  const [dateRange, setDateRange] = useState<DateRangeValue>({ start: null, end: null });
  const [timeVal, setTimeVal] = useState<string>('09:30');
  const [dateTimeVal, setDateTimeVal] = useState<Date | null>(null);

  useEffect(() => {
    const now = new Date();
    setSingleDate(now);
    setDateTimeVal(now);
  }, []);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    showToast({
      title: 'Form Submitted (UI Demo)',
      description: `Saved profile for ${fullName || 'User'} (${role}).`,
      variant: 'success',
    });
  };

  return (
    <div className="nova-stack">
      <PageHeader
        title="Form Elements Demo"
        subtitle="Inputs, floating labels, selections, autocomplete, toggles, and date/time pickers."
        breadcrumbs={[{ label: 'UI Framework' }, { label: 'Form Elements' }]}
      />

      <form onSubmit={handleSubmit} className="nova-stack">
        <section className="nova-grid">
          {/* Text & Specialized Inputs */}
          <div className="nova-col-6">
            <Card title="Input Controls" subtitle="Text, password, number, search, prefix/suffix, floating label & states">
              <div className="nova-stack">
                <Input
                  label="Full Name"
                  required
                  leftIcon={<FiUser />}
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  helperText="Visible on workspace profile"
                />

                <Input
                  label="Email Address (Floating Label)"
                  floatingLabel
                  type="email"
                  leftIcon={<FiMail />}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@company.com"
                />

                <Input
                  label="Password"
                  type="password"
                  defaultValue="nova-secret-123"
                  helperText="Click the eye icon to toggle visibility"
                />

                <div className="nova-grid">
                  <div className="nova-col-6">
                    <Input
                      label="Monthly Budget"
                      type="number"
                      prefix={<FiDollarSign />}
                      suffix="USD"
                      defaultValue="2500"
                    />
                  </div>
                  <div className="nova-col-6">
                    <Input
                      label="Workspace Domain"
                      prefix="https://"
                      suffix=".nova.app"
                      leftIcon={<FiGlobe />}
                      defaultValue="acme"
                    />
                  </div>
                </div>

                <Input
                  label="Search Input"
                  type="search"
                  placeholder="Search with clear button..."
                  defaultValue="Design system"
                />

                <div className="nova-grid">
                  <div className="nova-col-6">
                    <Input
                      label="Error State"
                      error
                      errorMessage="This field is required"
                      placeholder="Invalid input"
                    />
                  </div>
                  <div className="nova-col-6">
                    <Input
                      label="Read-only State"
                      readOnly
                      defaultValue="ORG-9482-LOCKED"
                    />
                  </div>
                </div>

                <Input
                  label="Disabled Input"
                  disabled
                  defaultValue="Disabled value"
                />

                <Textarea
                  label="Project Notes"
                  placeholder="Write architectural notes..."
                  helperText="Supports vertical resize and floating label mode"
                />
              </div>
            </Card>
          </div>

          {/* Selection & Date Pickers */}
          <div className="nova-col-6">
            <div className="nova-stack">
              <Card title="Selection Components" subtitle="Select, searchable select, multi-select, autocomplete, checkboxes, radios & switches">
                <div className="nova-stack">
                  <Select
                    label="Primary Role (Searchable)"
                    searchable
                    clearable
                    options={ROLE_OPTIONS}
                    value={role}
                    onChange={(val) => setRole(String(val))}
                  />

                  <Select
                    label="Framework Tags (Multi-Select)"
                    multiple
                    searchable
                    clearable
                    options={TAG_OPTIONS}
                    value={skills}
                    onChange={(val) => setSkills(Array.isArray(val) ? val : [])}
                    helperText="Select multiple tags with removable pills"
                  />

                  <Autocomplete
                    label="Region / Country (Autocomplete)"
                    options={COUNTRY_OPTIONS}
                    value={country}
                    onChange={(val) => setCountry(val)}
                    helperText="Type or use Arrow Up/Down + Enter"
                  />

                  <Divider label="Checkboxes, Radios & Switches" align="left" />

                  <div className="nova-cluster">
                    <Checkbox
                      label="Accept framework guidelines"
                      checked={agreeTerms}
                      onChange={(e) => setAgreeTerms(e.target.checked)}
                    />
                    <Checkbox label="Indeterminate state" indeterminate />
                    <Checkbox label="Disabled" disabled defaultChecked />
                  </div>

                  <RadioGroup
                    label="Deployment Tier"
                    direction="horizontal"
                    value={plan}
                    onChange={setPlan}
                    options={[
                      { label: 'Starter', value: 'starter' },
                      { label: 'Pro SaaS', value: 'pro' },
                      { label: 'Enterprise', value: 'enterprise' },
                    ]}
                  />

                  <div className="nova-cluster">
                    <Switch
                      label="Email Notifications"
                      checked={emailAlerts}
                      onChange={(e) => setEmailAlerts(e.target.checked)}
                      color="primary"
                    />
                    <Switch label="Auto Backup" defaultChecked color="success" />
                    <Switch label="Maintenance Mode" color="warning" />
                  </div>
                </div>
              </Card>

              <Card title="Date & Time Pickers" subtitle="Single date, range, time, and date-time pickers">
                <div className="nova-grid">
                  <div className="nova-col-6">
                    <DatePicker
                      label="Date Picker"
                      value={singleDate}
                      onChange={(v) => setSingleDate(v instanceof Date ? v : null)}
                    />
                  </div>
                  <div className="nova-col-6">
                    <DateRangePicker
                      label="Date Range Picker"
                      value={dateRange}
                      onChange={(v) => {
                        if (v && typeof v === 'object' && 'start' in v) {
                          setDateRange(v);
                        } else {
                          setDateRange({ start: null, end: null });
                        }
                      }}
                    />
                  </div>
                  <div className="nova-col-6">
                    <TimePicker
                      label="Time Picker"
                      value={timeVal}
                      onChange={(v) => setTimeVal(typeof v === 'string' ? v : '')}
                    />
                  </div>
                  <div className="nova-col-6">
                    <DateTimePicker
                      label="Date & Time Picker"
                      value={dateTimeVal}
                      onChange={(v) => setDateTimeVal(v instanceof Date ? v : null)}
                    />
                  </div>
                </div>
              </Card>
            </div>
          </div>
        </section>

        <Card>
          <div className="nova-flex-between">
            <span className="nova-text-muted">
              All form controls include accessible labels, ARIA attributes, and theme tokens.
            </span>
            <div className="nova-cluster">
              <Button
                type="button"
                variant="ghost"
                onClick={() =>
                  showToast({ title: 'Form changes discarded', variant: 'secondary' })
                }
              >
                Cancel
              </Button>
              <Button type="submit" variant="primary">
                Save Form Demo
              </Button>
            </div>
          </div>
        </Card>
      </form>
    </div>
  );
}
