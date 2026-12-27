import type { BlogArticle } from './articleTypes';

export const ARTICLES_PART_1: BlogArticle[] = [
  {
    slug: 'how-to-calculate-percentages',
    title: 'How to Calculate Percentages: A Clear Step-by-Step Guide',
    metaTitle: 'How to Calculate Percentages: Formulas & Examples',
    metaDescription:
      'Learn how to calculate percentages step by step with simple formulas, worked examples, mental math shortcuts, and common percentage conversions.',
    category: 'Fundamentals',
    publishedDate: '2026-12-27',
    readTimeMinutes: 5,
    recommendedMode: 'percent-of',
    recommendedModeLabel: 'What is X% of Y?',
    excerpt:
      'Understand the meaning of "per hundred" and master the three core percentage formulas used in school, finance, shopping, and everyday work.',
    intro: [
      'A percentage is simply a ratio expressed as a fraction out of 100. The word itself comes from the Latin phrase "per centum," meaning "by the hundred." Whenever you see a number followed by the % symbol, you are looking at how many parts out of every 100 equal parts are being described. For instance, 25% means 25 out of 100, which simplifies to one quarter (1/4) or the decimal 0.25.',
      'Percentages matter because they make comparisons fair across different totals. Saying a student scored 42 points tells you very little until you know the test had 50 possible points (84%). Likewise, saying a store discounted a jacket by $20 means something very different on a $40 jacket (50% off) than on a $400 coat (5% off). Converting raw amounts into percentages places everything on the same universal 0-to-100 scale.',
    ],
    sections: [
      {
        heading: 'The Three Core Percentage Formulas',
        paragraphs: [
          'Almost every percentage question you encounter in daily life reduces to one of three straightforward equations. Identifying which number represents the part, which represents the whole, and which represents the percentage rate is the most reliable way to pick the right formula.',
        ],
        bullets: [
          'Find a percentage of a number: Result = (Percentage ÷ 100) × Total. Use this when you know the rate and the starting amount, such as calculating tax, tip, or a discount.',
          'Find what percentage one number is of another: Percentage = (Part ÷ Whole) × 100. Use this when comparing a subset to a total, such as exam scores or budget shares.',
          'Find the whole from a known part and percentage: Whole = Part ÷ (Percentage ÷ 100). Use this when reversing a percentage, such as finding an original pre-discount price.',
        ],
        formula: 'Percentage = (Part ÷ Whole) × 100',
        inlineLink: {
          label: 'Try these formulas in the free Percentage Calculator',
          href: '/?mode=percent-of#calculator',
        },
      },
      {
        heading: 'Worked Examples You Can Follow',
        paragraphs: [
          'Reading a formula is helpful, but stepping through concrete numbers builds intuition quickly. Notice how converting between percentage form and decimal form always involves shifting the decimal point two places.',
        ],
        examples: [
          {
            title: 'Example 1: Finding a Percentage of a Number',
            problem: 'What is 15% of 200?',
            steps: [
              'Convert 15% to a decimal: 15 ÷ 100 = 0.15.',
              'Multiply the decimal by the total: 0.15 × 200 = 30.',
            ],
            answer: '15% of 200 equals 30.',
          },
          {
            title: 'Example 2: Expressing a Part as a Percentage',
            problem: 'A project completed 30 out of 200 tasks. What percentage is finished?',
            steps: [
              'Divide the completed part by the whole: 30 ÷ 200 = 0.15.',
              'Multiply by 100 to convert the decimal into a percentage: 0.15 × 100 = 15%.',
            ],
            answer: '15% of the project tasks are finished.',
          },
          {
            title: 'Example 3: Finding the Original Whole',
            problem: 'If 45 represents 30% of a monthly budget, what is the full budget?',
            steps: [
              'Convert 30% to a decimal: 30 ÷ 100 = 0.30.',
              'Divide the part by that decimal: 45 ÷ 0.30 = 150.',
            ],
            answer: 'The full monthly budget is 150.',
          },
        ],
      },
      {
        heading: 'Fast Mental Math Shortcuts',
        paragraphs: [
          'You do not always need a calculator to estimate percentages reliably. Because 10% and 1% require only shifting the decimal point, you can construct almost any everyday percentage by combining simple building blocks.',
          'Start with 10% by moving the decimal point one digit to the left. For example, 10% of 240 is 24. Once you know 10%, halving it gives 5% (12), doubling it gives 20% (48), and adding 10% plus 5% immediately gives 15% (36). Finding 1% is just one more shift to the left (2.4), which makes awkward figures like 12% or 18% effortless to estimate in seconds.',
        ],
        bullets: [
          '50%: Divide the number by 2.',
          '25%: Divide the number by 4 (or halve it twice).',
          '10%: Move the decimal point one place to the left.',
          '1%: Move the decimal point two places to the left.',
          '15%: Find 10%, halve it to get 5%, and add the two pieces together.',
        ],
      },
      {
        heading: 'When Percentages Exceed 100%',
        paragraphs: [
          'Beginners sometimes assume percentages must always stop at 100%. While a single pie chart of parts in a whole adds up to 100%, comparisons and growth rates regularly exceed 100%. For example, if a shop sells 150 items this month compared to a target of 100 items, sales reached 150% of the goal. Similarly, doubling a quantity from 50 to 100 represents a 100% increase, and tripling it to 150 represents a 200% increase.',
        ],
        inlineLink: {
          label: 'Learn more in Percentage Increase and Decrease Explained',
          href: '/blog/percentage-increase-and-decrease-explained',
        },
      },
    ],
    conclusion: [
      'Mastering percentages comes down to keeping track of the base value—the "whole" that equals 100%. Once you translate percentages into decimals by dividing by 100, multiplication and division handle the rest reliably.',
      'Whenever you want to double-check your mental math or see the exact steps laid out visually, open the main calculator and switch between modes for part-of-whole, ratios, percentage change, and direct percentage adjustments.',
    ],
    relatedSlugs: [
      'how-to-find-percentage-of-a-number',
      'percentage-increase-and-decrease-explained',
      'how-to-convert-fractions-to-percentages',
    ],
  },
  {
    slug: 'percentage-increase-and-decrease-explained',
    title: 'Percentage Increase and Decrease Explained With Examples',
    metaTitle: 'Percentage Increase & Decrease Formula & Examples',
    metaDescription:
      'Master percentage increase and decrease calculations with exact formulas, step-by-step worked examples, and why reverse changes do not cancel out.',
    category: 'Percent Change',
    publishedDate: '2026-12-27',
    readTimeMinutes: 6,
    recommendedMode: 'percent-change',
    recommendedModeLabel: '% Change',
    excerpt:
      'See how to measure growth and decline accurately from an original value to a new value, and avoid the classic reversal trap.',
    intro: [
      'Percentage increase and percentage decrease describe how much a quantity has grown or shrunk relative to where it started. You see these figures everywhere: salary raises, inflation updates, website traffic trends, store markdowns, and year-over-year revenue reports. Unlike raw differences—which depend heavily on scale—relative percentage change reveals the true magnitude of a shift.',
      'Consider two coffee shops that both gained 25 customers in a week. For a new shop that previously served 50 customers, gaining 25 is a dramatic +50% surge. For a busy downtown location serving 500 customers, gaining 25 is a modest +5% bump. Percentage change keeps that context front and center.',
    ],
    sections: [
      {
        heading: 'The Percentage Change Formula',
        paragraphs: [
          'Whether a value went up or down, the calculation uses the exact same directional formula. Always subtract the original (starting) value from the new (ending) value, divide by the original value, and multiply by 100.',
          'A positive result indicates a percentage increase. A negative result indicates a percentage decrease. When the original value is negative (such as moving from a financial loss of −50 to a profit of +25), dividing by the absolute value |Original| preserves the intuitive sign so that an upward move stays positive.',
        ],
        formula: 'Percentage Change = ((New − Original) ÷ |Original|) × 100',
        inlineLink: {
          label: 'Calculate increase or decrease with the % Change mode',
          href: '/?mode=percent-change#calculator',
        },
      },
      {
        heading: 'Step-by-Step Worked Examples',
        paragraphs: [
          'Let us walk through both an upward change and a downward change, plus how to apply a known percentage adjustment directly using multipliers.',
        ],
        examples: [
          {
            title: 'Example 1: Percentage Increase (50 to 75)',
            problem: 'Monthly sign-ups grew from 50 to 75. What is the percentage increase?',
            steps: [
              'Subtract original from new: 75 − 50 = 25.',
              'Divide by the original value: 25 ÷ 50 = 0.5.',
              'Multiply by 100: 0.5 × 100 = +50%.',
            ],
            answer: 'Sign-ups increased by +50%.',
          },
          {
            title: 'Example 2: Percentage Decrease (120 to 90)',
            problem: 'A product price dropped from $120 to $90. What is the percentage decrease?',
            steps: [
              'Subtract original from new: 90 − 120 = −30.',
              'Divide by the original value: −30 ÷ 120 = −0.25.',
              'Multiply by 100: −0.25 × 100 = −25%.',
            ],
            answer: 'The price decreased by 25% (−25%).',
          },
          {
            title: 'Example 3: Using Multipliers for Direct Adjustments',
            problem: 'A rent bill of $1,500 increases by 6%. What is the new monthly rent?',
            steps: [
              'Add the decimal rate to 1: 1 + 0.06 = 1.06.',
              'Multiply the original value by 1.06: 1,500 × 1.06 = 1,590.',
            ],
            answer: 'The new monthly rent is $1,590.',
          },
        ],
      },
      {
        heading: 'Why Equal Increases and Decreases Do Not Cancel Out',
        paragraphs: [
          'One of the most surprising facts about percentage change is asymmetry. Suppose an investment starts at $100 and rises by 20%. It reaches $120. If it then falls by 20% the following month, the drop is calculated against the new $120 base—not the original $100. Twenty percent of $120 is $24, so the investment lands at $96, leaving you down 4% overall.',
          'The same asymmetry makes recovery from large losses steep. A 50% drop cuts $100 down to $50. To get back to $100 from $50, you need a gain of $50—which is a 100% increase, not 50%. Checking the starting base every time prevents this costly misunderstanding.',
        ],
      },
      {
        heading: 'Handling Zero as a Starting Value',
        paragraphs: [
          'If your original value is 0, percentage change is mathematically undefined because the formula asks you to divide by zero. For example, going from 0 sales last quarter to 40 sales this quarter cannot be written as an accurate percentage growth rate. In reports and spreadsheets, clearly note "N/A (baseline is zero)" and report the absolute change (+40 units) instead.',
        ],
        inlineLink: {
          label: 'Compare Percentage Difference vs. Percentage Change',
          href: '/blog/percentage-difference-vs-percentage-change',
        },
      },
    ],
    conclusion: [
      'Whenever you track change over time, anchor your denominator strictly to the starting value. Positive results show growth, negative results show decline, and multipliers let you adjust numbers forward in a single multiplication.',
      'For fast verification with step-by-step explanations and visual side-by-side comparison bars, switch to the % Change tab on the calculator homepage.',
    ],
    relatedSlugs: [
      'percentage-difference-vs-percentage-change',
      'common-percentage-mistakes',
      'how-to-calculate-discounts-and-sale-prices',
    ],
  },
  {
    slug: 'how-to-find-percentage-of-a-number',
    title: 'How to Find a Percentage of a Number Quickly and Accurately',
    metaTitle: 'How to Find a Percentage of a Number (Fast Methods)',
    metaDescription:
      'Discover three easy methods to find any percentage of a number: decimal multiplication, fraction equivalents, and the 10% and 1% mental math method.',
    category: 'Fundamentals',
    publishedDate: '2026-12-27',
    readTimeMinutes: 5,
    recommendedMode: 'percent-of',
    recommendedModeLabel: 'What is X% of Y?',
    excerpt:
      'Three reliable ways to solve "What is X% of Y?"—whether you are using a calculator, pencil and paper, or mental math on the spot.',
    intro: [
      'The single most common percentage question people type into a calculator is "What is X% of Y?" You use it to figure out sales tax before checking out, calculate a restaurant tip, estimate a down payment on a house, check how much battery time remains, or see how many points you need to pass a class.',
      'Because "of" means multiplication in arithmetic, finding a percentage of a number is straightforward once you convert the percentage out of its % notation. Below are three practical methods—so you can pick the fastest one for whatever numbers are in front of you.',
    ],
    sections: [
      {
        heading: 'Method 1: The Decimal Multiplication Method',
        paragraphs: [
          'This universal method works cleanly for every percentage, including decimals like 7.25% or rates larger than 100% like 135%. Divide the percentage by 100 (move the decimal point two places left) and multiply the resulting decimal by your target number.',
        ],
        formula: 'Result = (Percentage ÷ 100) × Number',
        examples: [
          {
            title: 'Example: Finding 15% of 200',
            problem: 'Calculate 15% of 200.',
            steps: [
              'Divide 15 by 100 to get 0.15.',
              'Multiply 0.15 × 200 = 30.',
            ],
            answer: '30',
          },
          {
            title: 'Example: Finding 8.25% tax on $160',
            problem: 'Calculate 8.25% of $160.',
            steps: [
              'Move the decimal point two places left: 8.25% = 0.0825.',
              'Multiply 0.0825 × 160 = 13.2.',
            ],
            answer: '$13.20',
          },
        ],
        inlineLink: {
          label: 'Run your own numbers in the X% of Y Calculator',
          href: '/?mode=percent-of#calculator',
        },
      },
      {
        heading: 'Method 2: The Mental Math Decomposition Method',
        paragraphs: [
          'When you do not have a calculator handy, break the percentage into friendly chunks of 10%, 5%, 1%, and 0.5%. Finding 10% simply shifts the decimal point one digit left, while 1% shifts it two digits left.',
          'Suppose you want to calculate an 18% tip on a $70 dinner bill. Find 10% first ($7.00). Half of that is 5% ($3.50). Now find 1% ($0.70) and triple it to get 3% ($2.10). Add them together: $7.00 + $3.50 + $2.10 = $12.60. With a little practice, this takes less than five seconds.',
        ],
        bullets: [
          '15% of Y = 10% + half of 10% (5%).',
          '20% of Y = 10% × 2.',
          '35% of Y = (10% × 3) + 5%.',
          '99% of Y = Y − 1%.',
        ],
      },
      {
        heading: 'Method 3: Swapping Percentages (The Reversal Trick)',
        paragraphs: [
          'Because multiplication is commutative—meaning A × B equals B × A—finding X% of Y produces the exact same answer as finding Y% of X. This surprisingly handy math property turns awkward calculations into instant answers.',
          'For example, "What is 16% of 50?" looks slightly tedious until you flip it to "What is 50% of 16?" Half of 16 is immediately 8. Likewise, "What is 18% of 25?" becomes "25% of 18," which is one quarter of 18, or 4.5. Keep this trick in mind whenever the base number ends in 50, 25, 20, or 10.',
        ],
        examples: [
          {
            title: 'Example: Swapping 12% of 250',
            problem: 'Calculate 12% of 250 without a calculator.',
            steps: [
              'Swap the two numbers: 250% of 12.',
              'Split 250% into 200% + 50%.',
              '200% of 12 = 24, and 50% of 12 = 6.',
              'Add together: 24 + 6 = 30.',
            ],
            answer: '12% of 250 = 30.',
          },
        ],
      },
      {
        heading: 'Method 4: Simple Fraction Equivalents',
        paragraphs: [
          'Many everyday percentages match simple fractions. Knowing these pairs allows you to divide once instead of multiplying decimals: 25% is 1/4, 20% is 1/5, 12.5% is 1/8, 33.33% is 1/3, and 75% is 3/4. For example, 12.5% of 480 is simply 480 ÷ 8 = 60.',
        ],
        inlineLink: {
          label: 'Explore the complete Fractions to Percentages Guide',
          href: '/blog/how-to-convert-fractions-to-percentages',
        },
      },
    ],
    conclusion: [
      'Finding a percentage of a number becomes second nature once you treat percentages as decimals, fractions, or reversible products. Use the decimal method for exact decimal rates, and use decomposition or reversal for quick sanity checks.',
      'Return to the interactive calculator anytime to verify results with exact formula breakdowns and proportional visual bars.',
    ],
    relatedSlugs: [
      'how-to-calculate-percentages',
      'how-to-calculate-tip-and-tax-percentages',
      'how-to-convert-fractions-to-percentages',
    ],
  },
  {
    slug: 'percentage-difference-vs-percentage-change',
    title: 'Percentage Difference vs. Percentage Change: Which One Should You Use?',
    metaTitle: 'Percentage Difference vs. Percentage Change Explained',
    metaDescription:
      'Learn the exact difference between percentage difference and percentage change, when to use each formula, and worked examples showing both calculations.',
    category: 'Comparisons',
    publishedDate: '2026-12-27',
    readTimeMinutes: 5,
    recommendedMode: 'percent-difference',
    recommendedModeLabel: '% Difference',
    excerpt:
      'Stop mixing up the two most frequently confused percentage formulas. Here is a clear rule for deciding which denominator belongs in your calculation.',
    intro: [
      'Percentage difference and percentage change sound almost identical, and both measure how far apart two numbers sit. Yet applying the wrong one can produce dramatically misleading answers—sometimes differing by 20% or more on the exact same pair of numbers.',
      'The distinction hinges on a single question: does one value represent a clear "before" (starting point or reference) and the other an "after" (result)? If yes, use percentage change. If both values are equal-status peers measured side by side with no chronological order, use percentage difference.',
    ],
    sections: [
      {
        heading: 'When to Use Percentage Change',
        paragraphs: [
          'Use percentage change whenever there is a direction in time or a known baseline. Examples include stock prices from January to June, monthly electric bills compared to last month, or actual expenses compared to a forecasted budget.',
          'Because the starting value is the reference point, percentage change divides by the original value. It also keeps a plus (+) or minus (−) sign to indicate whether the quantity increased or decreased.',
        ],
        formula: 'Percentage Change = ((New − Old) ÷ |Old|) × 100',
        inlineLink: {
          label: 'Use the % Change Calculator mode',
          href: '/?mode=percent-change#calculator',
        },
      },
      {
        heading: 'When to Use Percentage Difference',
        paragraphs: [
          'Use percentage difference when neither number is the "correct" or "starting" baseline. Suppose Store A sells a laptop for $800 and Store B sells the same model for $1,000. You are not asking how much a price changed over time—you just want to describe how far apart the two prices are. Choosing Store A as the denominator yields 25%, while choosing Store B yields 20%.',
          'Percentage difference resolves that ambiguity symmetrically by dividing the absolute gap by the average (midpoint) of both numbers. Regardless of whether you type X first or Y first, the answer is always positive and identical.',
        ],
        formula: 'Percentage Difference = (|X − Y| ÷ ((X + Y) ÷ 2)) × 100',
        inlineLink: {
          label: 'Use the % Difference Calculator mode',
          href: '/?mode=percent-difference#calculator',
        },
      },
      {
        heading: 'Side-by-Side Comparison Using 80 and 100',
        paragraphs: [
          'Seeing both formulas applied to the exact same numbers (80 and 100) makes the distinction unmistakable.',
        ],
        examples: [
          {
            title: 'Percentage Change: From 80 to 100',
            problem: 'Website visitors rose from 80 per hour to 100 per hour.',
            steps: [
              'Gap: 100 − 80 = +20.',
              'Divide by the starting value (80): 20 ÷ 80 = 0.25.',
              'Multiply by 100: +25%.',
            ],
            answer: '+25% increase (from 80 to 100).',
          },
          {
            title: 'Percentage Change: From 100 to 80',
            problem: 'Website visitors fell from 100 per hour to 80 per hour.',
            steps: [
              'Gap: 80 − 100 = −20.',
              'Divide by the starting value (100): −20 ÷ 100 = −0.20.',
              'Multiply by 100: −20%.',
            ],
            answer: '−20% decrease (from 100 to 80).',
          },
          {
            title: 'Percentage Difference: Between 80 and 100',
            problem: 'Two independent sensors report readings of 80 units and 100 units.',
            steps: [
              'Absolute gap: |80 − 100| = 20.',
              'Average of both readings: (80 + 100) ÷ 2 = 90.',
              'Divide gap by average and multiply by 100: (20 ÷ 90) × 100 = 22.22%.',
            ],
            answer: '22.22% difference (symmetric, order does not matter).',
          },
        ],
      },
      {
        heading: 'What About Percentage Error?',
        paragraphs: [
          'A closely related third concept is percentage error, common in lab science and engineering. Percentage error compares a measured value against a known true or theoretical value: (|Measured − True| ÷ |True|) × 100. Because the true value acts as the fixed reference, it behaves like percentage change without caring about the direction of error.',
        ],
        bullets: [
          'Percentage change: comparing an old value to a new value over time.',
          'Percentage difference: comparing two peer values with no clear baseline.',
          'Percentage error: comparing an experimental estimate to a known exact value.',
        ],
      },
    ],
    conclusion: [
      'Before dividing, pause and identify your denominator. If time or a reference baseline exists, divide by the original value and report percentage change with a sign. If you are comparing two independent measurements side by side, divide by their average and report percentage difference.',
      'You can switch between both modes directly in our free calculator and view side-by-side visual comparison bars for any pair of numbers.',
    ],
    relatedSlugs: [
      'percentage-increase-and-decrease-explained',
      'percentage-points-explained',
      'common-percentage-mistakes',
    ],
  },
  {
    slug: 'how-to-calculate-discounts-and-sale-prices',
    title: 'How to Calculate Discounts, Sale Prices, and Stacked Promotions',
    metaTitle: 'How to Calculate Discounts & Sale Prices Easily',
    metaDescription:
      'Learn how to calculate percentage discounts, final sale prices, stacked coupons, and original pre-discount prices with clear step-by-step examples.',
    category: 'Everyday Math',
    publishedDate: '2026-12-27',
    readTimeMinutes: 5,
    recommendedMode: 'adjust-by-percent',
    recommendedModeLabel: 'Adjust by %',
    excerpt:
      'Know the real price at the register—including how to compute single markdowns, stacked coupon codes, and original prices in seconds.',
    intro: [
      'Retail signs love bold percentages: "30% off," "Extra 15% off clearance," or "Buy one, get the second 50% off." Knowing how to calculate the actual sale price keeps your budget honest and prevents the disappointment of a surprise total at checkout—especially when promotions stack together.',
      'Calculating discounts quickly comes down to focusing on the percentage you actually pay rather than only the percentage taken off. If an item is 25% off, you pay 75% of the sticker price. Turning subtraction into a single multiplication saves both steps and errors.',
    ],
    sections: [
      {
        heading: 'The One-Step Sale Price Formula',
        paragraphs: [
          'There are two ways to calculate a discounted price. The two-step method finds the dollar savings first and subtracts it from the original price. The faster one-step method multiplies the original price directly by the complement percentage you still pay.',
        ],
        formula: 'Sale Price = Original Price × (1 − Discount % ÷ 100)',
        examples: [
          {
            title: 'Example 1: Single Discount (25% Off $80)',
            problem: 'A pair of shoes costs $80 and is marked 25% off. What is the sale price?',
            steps: [
              'Find the portion you pay: 1 − 0.25 = 0.75 (75%).',
              'Multiply by the sticker price: $80 × 0.75 = $60.',
              'Savings check: $80 − $60 = $20 saved.',
            ],
            answer: 'The sale price is $60 (you save $20).',
          },
          {
            title: 'Example 2: Stacked Discounts (20% Off, Then Extra 10% Off)',
            problem: 'A $200 coat is 20% off, and you have an extra 10% coupon at checkout.',
            steps: [
              'Apply the first discount: $200 × 0.80 = $160.',
              'Apply the second discount to the new price: $160 × 0.90 = $144.',
              'Calculate the true total discount: ($200 − $144) ÷ $200 × 100 = 28% off.',
            ],
            answer: 'The final price is $144—an effective discount of 28%, not 30%.',
          },
        ],
        inlineLink: {
          label: 'Calculate discounts with Adjust by % (Decrease mode)',
          href: '/?mode=adjust-by-percent#calculator',
        },
      },
      {
        heading: 'Why Stacked Discounts Never Simply Add Together',
        paragraphs: [
          'A store offering "20% off plus an extra 10% off" is not offering 30% off. Each additional coupon applies to the reduced subtotal left over after the prior discount. In the $200 coat example above, you pay 0.80 × 0.90 = 0.72 of the original price, which means you save 1 − 0.72 = 0.28, or 28%.',
          'Notice one helpful mathematical surprise: the order of stacked percentage discounts does not change the final price. Taking 10% off first ($200 → $180) and then 20% off ($180 → $144) lands on the exact same $144. However, if one coupon is a flat dollar amount (like "$20 off") and the other is a percentage ("20% off"), applying the percentage first saves you more money.',
        ],
      },
      {
        heading: 'How to Reverse a Discount to Find the Original Price',
        paragraphs: [
          'Sometimes you know what you paid and the discount percentage, and you want to verify the original full price. A common mistake is adding the discount percentage back onto the sale price—that will always come up short. Instead, divide the sale price by (1 − Discount ÷ 100).',
        ],
        examples: [
          {
            title: 'Example 3: Finding the Pre-Discount Price',
            problem: 'You paid $105 after a 30% discount. What was the original tag price?',
            steps: [
              'Determine what fraction you paid: 1 − 0.30 = 0.70.',
              'Divide the sale price by 0.70: $105 ÷ 0.70 = $150.',
              'Verify: 30% off $150 is $45 off, leaving $105.',
            ],
            answer: 'The original price was $150.',
          },
        ],
      },
      {
        heading: 'Decoding "Buy One, Get One" Offers',
        paragraphs: [
          'Compare BOGO deals honestly by spreading the discount across every item purchased. "Buy one, get one free" on equally priced items equals 50% off each item. "Buy one, get one 50% off" works out to 25% off each item—a smaller bargain than many shoppers realize when buying only one pair.',
        ],
        inlineLink: {
          label: 'Learn about Sales Tax and Tips in our companion guide',
          href: '/blog/how-to-calculate-tip-and-tax-percentages',
        },
      },
    ],
    conclusion: [
      'Always multiply by the percentage you keep (1 minus the discount decimal) to get exact sale prices quickly. When stacking promotions, multiply the kept multipliers together instead of adding the advertised discounts.',
      'Test any markdown or coupon combination instantly using the Adjust by % mode in our calculator.',
    ],
    relatedSlugs: [
      'how-to-calculate-tip-and-tax-percentages',
      'common-percentage-mistakes',
      'percentages-in-everyday-life',
    ],
  },
];
