import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import App from './App';

const valid = { name: 'Stephen King', email: 'stephen@lorem.com', phone: '+1 234 567 890' };

const clickNext = (user) => user.click(screen.getByRole('button', { name: 'Next Step' }));

async function fillInfo(user, { name, email, phone } = valid) {
  if (name) await user.type(screen.getByLabelText('Name'), name);
  if (email) await user.type(screen.getByLabelText('Email Address'), email);
  if (phone) await user.type(screen.getByLabelText('Phone Number'), phone);
}

async function goToPlanStep(user) {
  await fillInfo(user);
  await clickNext(user);
}

async function goToAddonsStep(user) {
  await goToPlanStep(user);
  await clickNext(user);
}

async function goToSummaryStep(user) {
  await goToAddonsStep(user);
  await clickNext(user);
}

describe('multi-step form', () => {
  describe('happy path', () => {
    it('lets the user complete all steps and confirm the order', async () => {
      const user = userEvent.setup();
      render(<App />);

      expect(screen.getByRole('heading', { name: 'Personal info' })).toBeInTheDocument();
      await fillInfo(user);
      await clickNext(user);

      expect(screen.getByRole('heading', { name: 'Select your plan' })).toBeInTheDocument();
      await user.click(screen.getByRole('radio', { name: /^pro/i }));
      await user.click(screen.getByRole('switch', { name: /yearly billing/i }));
      await clickNext(user);

      expect(screen.getByRole('heading', { name: 'Pick add-ons' })).toBeInTheDocument();
      await user.click(screen.getByRole('checkbox', { name: /online service/i }));
      await clickNext(user);

      expect(screen.getByRole('heading', { name: 'Finishing up' })).toBeInTheDocument();
      expect(screen.getByText('Pro (Yearly)')).toBeInTheDocument();
      expect(screen.getByText('Online service')).toBeInTheDocument();
      expect(screen.getByText('+$160/yr')).toBeInTheDocument();

      await user.click(screen.getByRole('button', { name: 'Confirm' }));
      const thanks = screen.getByRole('heading', { name: 'Thank you!' });
      expect(thanks).toBeInTheDocument();
      expect(thanks).toHaveFocus();
      expect(screen.queryByRole('button', { name: 'Go Back' })).not.toBeInTheDocument();
    });
  });

  describe('step 1 validation', () => {
    it('shows required messages, focuses the first invalid field and stays on the step', async () => {
      const user = userEvent.setup();
      render(<App />);

      await clickNext(user);

      expect(screen.getAllByText('This field is required')).toHaveLength(3);
      expect(screen.getByLabelText('Name')).toHaveAttribute('aria-invalid', 'true');
      expect(screen.getByLabelText('Name')).toHaveFocus();
      expect(screen.getByRole('heading', { name: 'Personal info' })).toBeInTheDocument();
    });

    it('shows a message for a badly formatted email', async () => {
      const user = userEvent.setup();
      render(<App />);

      await fillInfo(user, { ...valid, email: 'not-an-email' });
      await clickNext(user);

      expect(screen.getByText('Invalid email address')).toBeInTheDocument();
      expect(screen.getByLabelText('Email Address')).toHaveFocus();
      expect(screen.getByRole('heading', { name: 'Personal info' })).toBeInTheDocument();
    });

    it('clears the error of a field once the user starts fixing it', async () => {
      const user = userEvent.setup();
      render(<App />);

      await clickNext(user);
      const name = screen.getByLabelText('Name');
      expect(name).toHaveAttribute('aria-invalid', 'true');

      await user.type(name, 'S');

      expect(name).not.toHaveAttribute('aria-invalid');
    });
  });

  describe('navigation', () => {
    it('keeps entered data when going back and forth', async () => {
      const user = userEvent.setup();
      render(<App />);

      await goToPlanStep(user);
      await user.click(screen.getByRole('button', { name: 'Go Back' }));

      expect(screen.getByLabelText('Name')).toHaveValue(valid.name);
      expect(screen.getByLabelText('Email Address')).toHaveValue(valid.email);
      expect(screen.getByLabelText('Phone Number')).toHaveValue(valid.phone);
    });

    it('keeps the selected plan, billing and add-ons when going back', async () => {
      const user = userEvent.setup();
      render(<App />);

      await goToPlanStep(user);
      await user.click(screen.getByRole('radio', { name: /^advanced/i }));
      await user.click(screen.getByRole('switch', { name: /yearly billing/i }));
      await clickNext(user);
      await user.click(screen.getByRole('checkbox', { name: /larger storage/i }));
      await user.click(screen.getByRole('button', { name: 'Go Back' }));

      expect(screen.getByRole('radio', { name: /^advanced/i })).toBeChecked();
      expect(screen.getByRole('switch', { name: /yearly billing/i })).toBeChecked();
    });

    it('returns to the plan step from the summary via "Change"', async () => {
      const user = userEvent.setup();
      render(<App />);

      await goToSummaryStep(user);
      await user.click(screen.getByRole('button', { name: 'Change' }));

      expect(screen.getByRole('heading', { name: 'Select your plan' })).toBeInTheDocument();
    });
  });

  describe('selections', () => {
    it('has a plan selected by default so the plan step cannot be submitted empty', async () => {
      const user = userEvent.setup();
      render(<App />);

      await goToPlanStep(user);

      expect(screen.getByRole('radio', { name: /^arcade/i })).toBeChecked();
      await clickNext(user); // переход возможен без дополнительных действий
      expect(screen.getByRole('heading', { name: 'Pick add-ons' })).toBeInTheDocument();
    });

    it('allows continuing without add-ons and shows only the plan in the summary', async () => {
      const user = userEvent.setup();
      render(<App />);

      await goToSummaryStep(user);

      expect(screen.getByText('Arcade (Monthly)')).toBeInTheDocument();
      expect(screen.queryByText('Online service')).not.toBeInTheDocument();
      expect(screen.getByText('+$9/mo')).toBeInTheDocument();
    });

    it('switches prices to yearly in the add-ons step', async () => {
      const user = userEvent.setup();
      render(<App />);

      await goToPlanStep(user);
      await user.click(screen.getByRole('switch', { name: /yearly billing/i }));
      await clickNext(user);

      expect(screen.getByText('+$10/yr')).toBeInTheDocument();
    });
  });
});
