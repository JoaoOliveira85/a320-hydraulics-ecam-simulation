import { ReactNode, useLayoutEffect } from "react";
import { NavLink } from "react-router-dom";
import { setThemeChoice, ThemeChoice, THEME_CHOICES, useTheme } from "hooks";
import EN from "constants/EN.json";
import "./Shell.scss";

const { title, views, theme_label, themes } = EN.shell;

export const Shell = ({ children }: { children: ReactNode }) => {
  const { choice, theme } = useTheme();

  useLayoutEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  return (
    <div className="shell">
      <header className="tk-appbar">
        <h1 className="tk-brand">{title}</h1>
        <nav className="tk-nav" aria-label={views.label}>
          <NavLink to="/" end>
            {views.ecam}
          </NavLink>
          <NavLink to="/cockpit">{views.cockpit}</NavLink>
        </nav>
        <label className="tk-appbar__end">
          <span className="tk-appbar__label">{theme_label}</span>
          <select
            className="tk-select"
            value={choice}
            onChange={(event) =>
              setThemeChoice(event.target.value as ThemeChoice)
            }
          >
            {THEME_CHOICES.map((option) => (
              <option key={option} value={option}>
                {themes[option]}
              </option>
            ))}
          </select>
        </label>
      </header>
      <main className="shell__main">{children}</main>
    </div>
  );
};
