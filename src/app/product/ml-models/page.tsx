import { CardGrid, CodePanel, PageHero, Split, Statement } from "@/components/sections/Blocks";
import { ClosingCta } from "@/components/sections/ClosingCta";
import { ChapterBand, ChapterPair } from "@/app/product/_components/Chapters";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "ML Models",
  description:
    "Train, test, calibrate and serve machine learning models in SQL, on the governed data your analysts already query. No export step and no separate ML platform.",
  path: "/product/ml-models",
});

const SQL = `CREATE MODEL shop.ml.churn
OPTIONS (algorithm = 'gradient_boosted_trees', label = 'churned', seed = 7)
AS SELECT spend_7d, spend_30d, visits_7d, churned FROM shop.ml.churn_train;

CREATE SERVING ENDPOINT shop.ml.churn_scoring
SERVE MODEL shop.ml.churn ALIAS champion
OPTIONS (key_columns = 'customer_id');`;

export default function MlModelsPage() {
  return (
    <main className="min-h-screen bg-white">
      <PageHero
        crumbs={[{ label: "Product", href: "/product" }, { label: "ML Models" }]}
        title="ML models. Tuned."
        sub="Gradient-boosted trees, random forests, linear regression, logistic regression, Naive Bayes and graph neural networks are included, plus many more. They run on your governed data, with no separate ML platform to set up and integrate."
        image="/assets/brand/hero-ml.webp"
      />

      <CardGrid
        heading={"Machine Learning models to get you started.\nAgents then tune them to your organisation's requirements."}
        headingClass="!text-[clamp(1.6rem,2.9vw,2.75rem)] !leading-[1.1]"
        variant="ruled"
        items={[
          { tag: "01", title: "Gradient-boosted trees", text: "Running on the LightGBM engine. The standard choice for tabular prediction such as fraud, churn and risk, including problems where the positive class is rare." },
          { tag: "02", title: "Random forests", text: "A robust baseline that needs little tuning." },
          { tag: "03", title: "Linear regression", text: "With ridge and weighted fits, or one model per group in a single statement: per region, per product, per branch." },
          { tag: "04", title: "Logistic regression", text: "With readable per-feature contributions behind every score." },
          { tag: "05", title: "Naive Bayes", text: "Gaussian and categorical, for binary or multiclass labels." },
          { tag: "06", title: "Graph neural networks (GATv2)", text: "Classify transactions between accounts using the shape of the network around them, and explain which connections drove each call. Built for patterns that spread across many accounts, such as money laundering." },
        ]}
        after={<Statement text="And many, many more..." className="mt-20 lg:mt-24" />}
      />

      <Split
        divider="none"
        eyebrow="01 · Train your own in SQL"
        heading="If you can write a query, you can train a model"
        lede="Choose the algorithm, point it at a data product and train it in place."
        body="No data export, no separate environment and no hand-off between teams. Analysts call a model from the query on the governed data products and get a prediction back."
      />

      <CodePanel
        eyebrow="One lifecycle, start to finish"
        heading="One statement to train a model. One to serve it."
        intro="Train, test, calibrate and serve models in SQL, on the same governed tables your analysts already query."
        code={SQL}
      />

      <ChapterPair
        items={[
          {
            eyebrow: "02 · Models close to the data",
            heading: "Run the models on your data",
            lede: "Models close to the data, powered by [EOS](/eos/).",
            body: "Accelerated model training and development. Train and fine-tune models in minutes, not months. Build data sets in seconds and use them for accelerated feature engineering.",
          },
          {
            eyebrow: "03 · Preparation built in",
            heading: "Scoring prepares data exactly the way training did",
            lede: "Preparation is stored inside the model.",
            body: "Standardisation, imputation, one-hot encoding and bucketing are fitted on the training data and stored inside the model. There is no separate preparation step to keep in line.",
          },
        ]}
      />
      <ChapterBand
        eyebrow="04 · Decisions with a stated error rate"
        heading="Tell a reviewer how often the model will miss, before they rely on it"
        lede="You choose the miss rate up front, such as 5% or 1%."
        body="Conformal calibration turns scores into prediction sets with the miss rate you chose. Reviewers know what they are relying on before a model goes anywhere near a decision."
      />
      <Split
        divider="none"
        eyebrow="05 · QLabs for data science teams"
        heading="ML, feature engineering and data science on governed, streaming data products"
        lede="Features and predictions carry the same contracts and lineage as the source data."
        body="QLabs gives data science teams direct access to governed, streaming data products. Their work is governed from the first experiment, rather than retrofitted before go-live."
      />

      <ClosingCta
        heading="See built-in models on your own data"
        primary={{ label: "Request a demo", href: "/contact" }}
        secondary={{ label: "Explore the platform", href: "/product" }}
      />
    </main>
  );
}
