---
title: "Teaching a Model to Spot Phishing Websites"
summary: How my team built a machine learning model that catches 93% of phishing websites using only seven characteristics of a site, and what it would take to trust it in the real world.
date: 2026-11-15
period: Fall 2026
tags: [Machine Learning, Python, Phishing, scikit-learn]
draft: true
---

<!--
  DRAFT. Two things to confirm before publishing:
  1. Semester: I assumed Fall 2026 (this semester). Correct it if not.
  2. "What I took away": my wording. Make sure it sounds like you.
-->

One visit to a phishing website can mean a stolen password, a drained bank account, or an attacker inside a company's email. There are far too many websites for anyone to check by hand, so in CYBER 362, my three-person team built a machine learning model to do the first check automatically: **is this website phishing or legitimate?**

The catch: we had 37 website characteristics available, but the project only let us use **seven**. Picking the right seven turned out to be most of the work.

## The data

We started with 5,000 labeled websites, about half phishing and half legitimate. Each one was described by numbers like the length of its URL, how many dashes and digits it had, whether its forms sent data without encryption, and whether it used pop-ups.

## Cleaning: finding the impossible

Before training anything, we had to make the data trustworthy. Two things stood out.

**Missing values that didn't look missing.** We found 147 missing entries, but 39 of them weren't blank. They were a single space. The standard pandas check (`isna()`) doesn't count a space as missing, and those spaces made 18 numeric columns load as text. A missing-value check alone would have missed them.

**Values that couldn't be true.** A big number isn't automatically wrong. Phishing URLs are often long and messy, and that's exactly what a model needs to learn. So we only flagged a value when it contradicted the rest of its own row:

- One website had **100 dashes in a 56-character URL**.
- Another had **250 digits in a 109-character URL**.
- A third had a URL length of **2,000**, but its hostname, path, and query only added up to about 105.

![Three scatter plots comparing URL length with dashes, digits, and URL parts. Each flagged value sits on the impossible side of the line.](/images/phishing-ml/impossible-values.webp)

In each plot, the dashed line is where a part equals the whole URL. A point above it means a part is bigger than the whole, which is impossible. We set those three values to missing and filled them in later from similar websites (KNN imputation). We also removed 143 duplicate rows, leaving **4,857 websites**.

## Choosing seven features

We ranked features several ways: correlation with the label, mutual information, and random forest importance. Then we compared candidate sets directly instead of trusting any single ranking. When the methods disagreed about a feature, we trained models both ways and let the results decide.

The biggest turning point came after we built tree-based models. They showed that two features on our original list, iframes and "sensitive words" in the URL, weren't pulling their weight. They also surfaced two features our correlation analysis had missed: **the share of a page's resources loaded from other websites**, and **the number of digits in the URL**. We used our one allowed revision to swap them in, and validation accuracy jumped from **86.5% to 91.0%**.

Our final seven:

| Feature | What it measures |
| --- | --- |
| PctExtResourceUrls | Share of the page's content loaded from other websites |
| NumDash | Dashes in the URL |
| NumNumericChars | Digits in the URL |
| PathLevel | How deep the page sits in the site's folders |
| InsecureForms | Whether forms send data without encryption |
| NumDots | Dots in the URL |
| NumQueryComponents | Number of parameters in the URL's query string |

## The baseline

Our starting benchmark was a single **decision tree**, tuned with 5-fold cross-validation. It classified about **87%** of websites correctly and caught about 89% of phishing sites. That's not bad, but it meant 1 in 10 phishing sites got through.

## Six models, one winner

For the final phase, we tuned six algorithms under identical conditions: the same seven features, the same split, and the same folds. We held 20% of the websites (972) back, untouched until the very end, so the final scores reflect websites the models had never seen.

| Model | Accuracy | Phishing caught (recall) | AUC |
| --- | --- | --- | --- |
| **Gradient boosting** | **91.9%** | **93.2%** | **0.974** |
| Random forest | 90.3% | 91.3% | 0.968 |
| KNN | 89.4% | 92.8% | 0.951 |
| SVM | 88.3% | 88.8% | 0.952 |
| Decision tree (baseline) | 87.4% | 87.5% | 0.943 |
| Logistic regression | 81.8% | 85.0% | 0.869 |

![ROC curves for all six models. Gradient boosting's curve sits highest across most of the range.](/images/phishing-ml/roc-curves.webp)

**Gradient boosting** won on every measure. It builds hundreds of small decision trees one after another, with each one correcting the mistakes of the last. Compared with our baseline tree, it was 4.5 points more accurate and missed **32** phishing websites instead of **59**.

Logistic regression finishing last told us something too: the relationship between these features and phishing isn't a straight line.

## What the errors mean

On the 972 held-out websites, the model:

- Caught **441 of 473** phishing websites and missed 32.
- Correctly passed **452 of 499** legitimate websites and flagged 47 by mistake.

Those two mistakes don't cost the same. A false alarm wastes a minute and maybe a help-desk ticket. A missed phishing site can mean stolen credentials or malware. That's why we cared most about **recall** (how many phishing sites get caught), and why, in a real deployment, we'd lower the cutoff to catch even more phishing in exchange for a few more false alarms.

## Testing our own predictions

We started the project with hypotheses, and not all of them held up:

- **"The model will be over 95% accurate."** Not supported. We landed at about 92%.
- **"Sites with pop-ups are more likely to be phishing."** Contradicted. Only 1 of the 26 sites with pop-ups was phishing.
- **"More sensitive words in the URL means more likely phishing."** Supported statistically, but another feature ended up more useful in the model.
- **"URL features and page-content features together beat either one alone."** Supported. Both together reached 91.9%, versus 86.5% for URL features only and 82.8% for page features only.

## Would I trust it?

As an early warning system, yes. As the only defense, no. About 7 in 100 phishing sites would still get through, and phishing changes over time while our data came from a single, undated dataset. Attackers can also change the exact characteristics the model relies on.

Our recommendation was to run it in **"warn and review" mode** first: flag suspicious sites for users and analysts, give people an easy way to report false alarms, test it on recent websites, and retrain it regularly. It should sit alongside email filters, blocklists, and user training, not replace them.

## My part

The project ran in phases, and contributions were split across the team. The parts I worked on were:

- **Framing the problem:** the problem statement, why it matters, and our research questions and hypotheses.
- **Data cleaning:** finding the impossible values, removing duplicates, filling in missing values, and scaling the data.
- **Exploratory analysis:** correlations between features, low-variability features, and clustering.
- **Feature selection:** comparing candidate feature sets and choosing the final list.
- **The feature revision and baseline model:** testing the two replacement features that raised accuracy from 86.5% to 91.0%, and building and tuning the baseline decision tree.

## What I took away

<!-- CHECK: My wording, built from the project. Make sure it sounds like you. -->

The model itself was the easy part. Most of the real work happened before training: catching missing values disguised as spaces, separating impossible values from merely unusual ones, and questioning our own feature choices when the evidence pointed elsewhere. Swapping two features improved validation accuracy about as much as switching from a single tree to gradient boosting did.
