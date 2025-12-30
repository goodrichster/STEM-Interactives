import React from "react";
import NormalSim from "./components/NormalSim.jsx";
import PracticeGen from "./components/PracticeGen.jsx";

const Section = ({ title, children, id }) => (
  <section id={id} className="mx-auto w-full max-w-6xl px-4 py-10">
    <h2 className="mb-4 text-2xl font-semibold">{title}</h2>
    <div className="text-base leading-relaxed text-gray-800">{children}</div>
  </section>
);

const Badge = ({ label }) => (
  <span className="inline-flex items-center rounded-full border px-2 py-0.5 text-xs font-medium tracking-wide">
    {label}
  </span>
);

const UnitCard = ({ unit }) => (
  <article className="rounded-2xl border bg-white p-5 shadow-sm">
    <header className="mb-3 flex items-start justify-between gap-3">
      <div>
        <h3 className="text-xl font-semibold">
          {unit.id}. {unit.title}
        </h3>
        <p className="mt-1 text-sm text-gray-600">{unit.periods}</p>
      </div>
      <div className="text-right">
        <div className="text-xs uppercase tracking-wide text-gray-500">
          Exam Weight
        </div>
        <div className="text-base font-bold">{unit.examWeight}</div>
      </div>
    </header>

    <p className="text-gray-800">{unit.description}</p>

    <div className="mt-3 flex flex-wrap gap-2">
      {unit.bigIdeas.map((b) => (
        <Badge key={b} label={b} />
      ))}
    </div>

    <details className="mt-4 rounded-xl bg-gray-50 p-4 open:shadow-inner">
      <summary className="cursor-pointer select-none text-sm font-semibold">
        Open unit content blocks
      </summary>
      <div className="mt-3 space-y-4">{unit.children}</div>
    </details>
  </article>
);

export default function App() {
  const UNIT1 = {
    id: 1,
    title: "Exploring One-Variable Data",
    examWeight: "15–23%",
    periods: "~14–16 class periods",
    bigIdeas: ["VAR", "UNC"],
    description:
      "Describe and compare distributions; shape, center, variability, and unusual features. Introduce the normal model.",
    children: (
      <>
        <div className="rounded-xl bg-white p-4 shadow">
          <h4 className="text-base font-semibold">Learn</h4>
          <p className="mt-1 text-sm text-gray-700">
            Describe distributions by <strong>shape, center, spread</strong>, and
            unusual features (gaps/outliers). Use median/IQR for skewed data, mean/SD for roughly symmetric data.
          </p>
          <p className="mt-2 text-sm text-gray-700">
            The <strong>normal model</strong> is symmetric and bell-shaped, defined by mean and standard deviation.
          </p>
        </div>
        <div className="rounded-xl bg-white p-4 shadow">
          <h4 className="text-base font-semibold">Worked Examples</h4>
          <ol className="mt-1 list-decimal pl-5 text-sm text-gray-700 space-y-1">
            <li>
              Histogram of commute times: skewed right; median 20; IQR 15; outliers above 60.
            </li>
            <li>
              Empirical rule: with mean 75 and SD 8, about 68% are 67–83.
            </li>
          </ol>
        </div>
        <div className="rounded-xl bg-white p-4 shadow">
          <h4 className="text-base font-semibold">Common Misconceptions</h4>
          <ul className="mt-1 list-disc pl-5 text-sm text-gray-700 space-y-1">
            <li>Using the mean as “typical” when data are skewed.</li>
            <li>Assuming all bell shapes are normal.</li>
            <li>Ignoring outliers’ effect on mean/SD.</li>
          </ul>
        </div>
        <div className="rounded-xl bg-white p-4 shadow">
          <h4 className="text-base font-semibold">Vocabulary</h4>
          <ul className="mt-1 list-disc pl-5 text-sm text-gray-700 space-y-1">
            <li><strong>Distribution</strong>: overall pattern of values.</li>
            <li><strong>Mean</strong>: arithmetic average; not resistant.</li>
            <li><strong>Median</strong>: middle value; resistant.</li>
            <li><strong>Standard deviation</strong>: typical distance from mean.</li>
            <li><strong>Normal distribution</strong>: bell-shaped, symmetric.</li>
          </ul>
        </div>
        <div className="rounded-xl bg-white p-4 shadow opacity-80">
          <h4 className="text-base font-semibold">Practice (coming soon)</h4>
          <p className="mt-1 text-sm text-gray-700">MC & FRQ checks with hints.</p>
        </div>
        <div className="rounded-xl bg-white p-4 shadow opacity-80">
          <h4 className="text-base font-semibold">Interactive Simulation</h4>
          <p className="mt-1 text-sm text-gray-700">
            <NormalSim />
          <div className="mt-4" />
          <PracticeGen />
          </p>
        </div>
      </>
    ),
  };

  const UNIT2 = {
    id: 2,
    title: "Exploring Two-Variable Data",
    examWeight: "5–7%",
    periods: "~10–11 class periods",
    bigIdeas: ["VAR", "DAT"],
    description:
      "Relationships between variables; scatterplots, correlation, least squares regression, residuals, and departures from linearity.",
    children: (
      <>
        <div className="rounded-xl bg-white p-4 shadow">
          <h4 className="text-base font-semibold">Learn</h4>
          <p className="mt-1 text-sm text-gray-700">
            For two quantitative variables, start with a <strong>scatterplot</strong>. Look for direction (positive/negative),
            form (linear/nonlinear), and strength. Summarize linear strength with the <strong>correlation r</strong> (–1 to 1).
          </p>
          <p className="mt-2 text-sm text-gray-700">
            A <strong>least-squares regression line</strong> predicts a response y from an explanatory x by minimizing squared residuals.
            The <strong>slope</strong> estimates the average change in y for a 1-unit increase in x; the <strong>y-intercept</strong> is the model’s y when x = 0.
          </p>
          <p className="mt-2 text-sm text-gray-700">
            Check model fit with a <strong>residual plot</strong>; randomness around 0 supports linearity. Curvature or fanning indicates a poor linear fit or nonconstant variance.
          </p>
        </div>
        <div className="rounded-xl bg-white p-4 shadow">
          <h4 className="text-base font-semibold">Worked Examples</h4>
          <ol className="mt-1 list-decimal pl-5 text-sm text-gray-700 space-y-1">
            <li>
              <strong>Interpret r and r²:</strong> With r = 0.82, the relationship is strong and positive. If r² = 0.67, about 67% of variability in y is explained by x via the linear model.
            </li>
            <li>
              <strong>Regression equation:</strong> If the fitted line is \\(\\hat y = 2.4 + 1.7x\\), then each 1-unit increase in x is associated with an estimated +1.7 in y, on average. Predict y at x = 5: \\(\\hat y = 2.4 + 1.7(5) = 10.9\\).
            </li>
          </ol>
        </div>
        <div className="rounded-xl bg-white p-4 shadow">
          <h4 className="text-base font-semibold">Common Misconceptions</h4>
          <ul className="mt-1 list-disc pl-5 text-sm text-gray-700 space-y-1">
            <li>Confusing correlation with causation.</li>
            <li>Assuming a large |r| implies a linear model is appropriate (always check a residual plot!).</li>
            <li>Using the regression line to extrapolate far beyond the data range.</li>
          </ul>
        </div>
        <div className="rounded-xl bg-white p-4 shadow">
          <h4 className="text-base font-semibold">Vocabulary</h4>
          <ul className="mt-1 list-disc pl-5 text-sm text-gray-700 space-y-1">
            <li><strong>Explanatory / Response variables</strong>: x predicts; y is predicted.</li>
            <li><strong>Correlation (r)</strong>: strength/direction of linear association (–1 to 1).</li>
            <li><strong>Least-squares regression</strong>: line minimizing squared residuals.</li>
            <li><strong>Residual</strong>: observed minus predicted (y – \\(\\hat y\\)).</li>
            <li><strong>Coefficient of determination (r²)</strong>: proportion of y-variability explained by x.</li>
          </ul>
        </div>
        <div className="rounded-xl bg-white p-4 shadow opacity-80">
          <h4 className="text-base font-semibold">Practice (coming soon)</h4>
          <p className="mt-1 text-sm text-gray-700">Reading scatterplots, computing residuals, interpreting r and r².</p>
        </div>
        <div className="rounded-xl bg-white p-4 shadow opacity-80">
          <h4 className="text-base font-semibold">Interactive Simulation</h4>
          <p className="mt-1 text-sm text-gray-700">
            Planned: draggable points to see how r and the regression line change; toggle to show residual plot.
          </p>
        </div>
      </>
    ),
  };

  const UNITS = [UNIT1, UNIT2];

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      <header className="border-b bg-white/90 backdrop-blur">
        <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-4 py-5">
          <div className="flex items-center gap-3">
            <div className="h-8 w-8 rounded-xl bg-sky-500" aria-hidden />
            <h1 className="text-xl font-bold tracking-tight">AP Statistics Prep</h1>
          </div>
          <nav className="hidden gap-6 md:flex">
            <a className="text-sm text-gray-700 hover:underline" href="#units">Units</a>
          </nav>
        </div>
      </header>

      <Section id="units" title="Units (content-first)">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {UNITS.map(u => <UnitCard unit={u} key={u.id} />)}
        </div>
      </Section>

      <footer className="mt-10 border-t bg-white/70">
        <div className="mx-auto w-full max-w-6xl px-4 py-8 text-sm text-gray-600">
          Content-first scaffold for AP Statistics — Units 1 & 2 filled. Interactives coming next.
        </div>
      </footer>
    </div>
  );
}
