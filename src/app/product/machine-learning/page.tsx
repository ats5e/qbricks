import { pageMeta } from "@/lib/seo";
import { CopyPage, type CopyPageContent } from "../CopyPage";

export const metadata = pageMeta({
  title: "Machine learning on governed data",
  description:
    "Train, score and explain models on governed data without moving it. Use QBricks models, build your own in SQL, or bring the models you already trust.",
  path: "/product/machine-learning",
});

// Copy from David's "QBricks Website Copy: Machine Learning" (25 Oct 2026). Substance and figures are his;
// wording changed only where it broke the glossary in STRATEGY.md section 5 (Dec 2026 review).
const content: CopyPageContent = {
  crumb: "Machine learning",
  image: "/assets/brand/hero-ml.webp",
  headline: "Machine learning where your governed data already lives.",
  placing:
    "Machine learning is one thing you can run on the data QBricks delivers, alongside the models you already trust.",
  introHeading: "Three ways to run machine learning on governed data.",
  subhead:
    "Train, score and explain models on governed data, without moving it to another platform. Use our models, build your own in SQL, or take the data to the models you already trust.",
  intro:
    "Most machine learning projects in financial services slow down long before the model. Data scientists wait for IT to prepare the data, test their models, find what is missing and go back to IT to start again. Each round is slow, and each copy of the data is harder to trace back to its source, which is what regulators expect. With QBricks, your data science teams can design and build data products themselves. Our aim is that they test and iterate in hours, not months of waiting on pipelines. The rules and checks that govern your data also govern the model inputs and predictions.",
  sections: [
    {
      id: "models",
      label: "Models out of the box",
      headline: "Production models, one SQL statement away.",
      subhead:
        "Several types of model are built into QBricks. They are trained and run where your data already is, and each result says how confident the model is.",
      intro:
        "The models are built directly into EOS, the engine inside QBricks. There is no separate machine learning platform to set up and no data to copy. Your analyst points a model at checked data, and QBricks does the training and scoring in place.",
      more: [{ label: "See the built-in models", href: "/product/built-in-ml-models" }],
    },
    {
      id: "sql",
      label: "Build your own model with SQL",
      headline: "If you can write a query, you can build a model.",
      subhead:
        "Turn checked data into a trained model. No separate environment, no data copies, no hand-off between analyst and data scientist.",
      intro:
        "The people who understand your data best are usually the ones writing SQL against it. QBricks puts model building in their hands. Write the query that defines your training set, choose an algorithm, and QBricks trains the model in place, on the same governed data your reports already use.",
    },
    {
      id: "bring-your-own",
      label: "Bring your own models",
      headline: "Your models. Governed data.",
      subhead:
        "Your data scientists pull checked, approved data straight into the tools and models they already rely on, with a few lines of code. They can also design their own data products, with access controlled by your organisation's own security rules.",
      intro:
        "Most institutions have years invested in their own models: credit scorecards, fraud engines, pricing and risk models that have passed validation and earned trust. QBricks does not ask you to replace them. Your data science teams get direct access to QBricks data, so every model starts from data that has already been approved.",
      more: [{ label: "Bring your own model", href: "/product/bring-your-own-model" }],
    },
  ],
  next: { label: "Read about agents", href: "/product/agents" },
};

export default function MachineLearningPage() {
  return <CopyPage content={content} />;
}
