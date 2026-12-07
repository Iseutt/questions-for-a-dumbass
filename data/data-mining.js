QFD.course({
  id: "data-mining",
  name: "Data Mining",
  icon: "⛏️",
  blurb: "Outliers, hierarchical clustering and K-means, PCA, regression and cross-validation, classification and association rules.",
  exam: "Written exam: 65% of the final grade, Topics 1 to 4.",
  legend: "Sources shown after each answer: “Clustering · slides 25-28” = the deck name and the slide numbers printed on that deck. Each deck starts again at 1.",
  sessions: [
    {
      id: "dm1", short: "Outliers", name: "Topic 1a · Outlier detection",
      themes: [
        { id: "dm-uni", name: "Univariate outliers" },
        { id: "dm-multi", name: "Multivariate outliers & Mahalanobis" },
      ],
    },
    {
      id: "dm2", short: "Clustering", name: "Topic 1b · Clustering",
      themes: [
        { id: "dm-hc", name: "Hierarchical clustering" },
        { id: "dm-km", name: "K-means" },
      ],
    },
    {
      id: "dm3", short: "PCA", name: "Topic 2 · Covariance and PCA",
      themes: [
        { id: "dm-cov", name: "Covariance & correlation" },
        { id: "dm-pca", name: "Principal component analysis" },
      ],
    },
    {
      id: "dm4", short: "Regression", name: "Topic 3 · Predicting continuous variables",
      themes: [
        { id: "dm-fit", name: "Fit, R² and adjusted R²" },
        { id: "dm-cv", name: "Cross-validation & error metrics" },
        { id: "dm-ts", name: "Time series: trends" },
      ],
    },
    {
      id: "dm5", short: "Classification", name: "Topic 4 · Predicting categorical variables",
      themes: [
        { id: "dm-da", name: "Discriminant analysis & k-NN" },
        { id: "dm-logit", name: "Logistic regression & metrics" },
        { id: "dm-ar", name: "Association rules" },
      ],
    },
  ],
});
