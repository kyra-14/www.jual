import { render, screen, fireEvent } from '@testing-library/react';
import { LanguageProvider, useLanguage } from './LanguageContext';
import { translations } from '../data/translations';

function LanguageProbe() {
  const { lang, toggleLang, pick } = useLanguage();
  return (
    <div>
      <span data-testid="lang">{lang}</span>
      <span data-testid="label">{pick(translations.nav.estimator)}</span>
      <button type="button" onClick={toggleLang}>
        Toggle
      </button>
    </div>
  );
}

describe('LanguageContext', () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it('defaults to id and switches cleanly between id and en', () => {
    render(
      <LanguageProvider>
        <LanguageProbe />
      </LanguageProvider>,
    );

    expect(screen.getByTestId('lang')).toHaveTextContent('id');
    expect(screen.getByTestId('label')).toHaveTextContent('Estimasi');
    expect(document.documentElement.lang).toBe('id');

    fireEvent.click(screen.getByRole('button', { name: 'Toggle' }));
    expect(screen.getByTestId('lang')).toHaveTextContent('en');
    expect(screen.getByTestId('label')).toHaveTextContent('Estimator');
    expect(document.documentElement.lang).toBe('en');

    fireEvent.click(screen.getByRole('button', { name: 'Toggle' }));
    expect(screen.getByTestId('lang')).toHaveTextContent('id');
  });
});
