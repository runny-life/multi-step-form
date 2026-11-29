import { useState } from 'react';
import Field from '@/components/Field/Field';
import StepLayout from '@/components/StepLayout/StepLayout';
import { STEPS } from '@/data/steps';
import { validateInfo } from '@/utils/validate';
import styles from './StepInfo.module.scss';

const FIELD_ORDER = ['name', 'email', 'phone'];

export default function StepInfo({ info, onChange, onNext }) {
  const [errors, setErrors] = useState({});

  const handleChange = (event) => {
    const { name, value } = event.target;
    onChange(name, value);

    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = (event) => {
    const nextErrors = validateInfo(info);
    setErrors(nextErrors);

    const firstInvalid = FIELD_ORDER.find((name) => nextErrors[name]);
    if (firstInvalid) {
      event.currentTarget.elements.namedItem(firstInvalid).focus();
      return;
    }

    onNext();
  };

  return (
    <StepLayout
      title="Personal info"
      description="Please provide your name, email address, and phone number."
      step={STEPS.INFO}
      onSubmit={handleSubmit}
    >
      <div className={styles.fields}>
        <Field
          label="Name"
          name="name"
          type="text"
          placeholder="e.g. Stephen King"
          autoComplete="name"
          required
          value={info.name}
          onChange={handleChange}
          error={errors.name}
        />
        <Field
          label="Email Address"
          name="email"
          type="email"
          placeholder="e.g. stephenking@lorem.com"
          autoComplete="email"
          required
          value={info.email}
          onChange={handleChange}
          error={errors.email}
        />
        <Field
          label="Phone Number"
          name="phone"
          type="tel"
          placeholder="e.g. +1 234 567 890"
          autoComplete="tel"
          required
          value={info.phone}
          onChange={handleChange}
          error={errors.phone}
        />
      </div>
    </StepLayout>
  );
}
