# Numerical interactives

The Gaussian examples use ordinary univariate normal distributions with
finite means and finite positive precisions $\pi=1/\sigma^2$. Multiplying
two factors adds their precisions and gives the precision-weighted mean
$(\pi_1\mu_1+\pi_2\mu_2)/(\pi_1+\pi_2)$. The product helper scales
the precisions by a common power of two before combining the means. It
preserves small contributions when the weight alone would round to zero
and halves both weights together if either of two opposing products
overflows. This preserves cancellation before division. If rounding or
overflow would put the result outside the interval between the means,
the helper uses interpolation or normalized weights. The returned
precision is the ordinary JavaScript sum.
If that sum exceeds the finite range, it can be `Infinity` even when
the mean is finite. Helpers that require finite precision reject it.

The log-density, KL, and free-energy helpers share
the Gaussian parameter checks. Invalid parameters raise `RangeError`.
The log-density helper `gaussianLogPdf` applies the same error rule to
nonfinite observations. See the [numerical helper signatures](../../docs/api-reference.md#active-inference-helpers).
[Gaussian implementation](../../src/utils/activeInference.js) [@spin-source; @parr2022].

For a prior over state $s$ and a Gaussian observation $o$ centered on
$s$ with precision $\pi_o$, the free-energy helper returns $F$, KL to the
prior, and expected log likelihood. For an approximate posterior $q$
with mean $\mu_q$ and precision $\pi_q$, it computes
$F=\mathrm{KL}(q\Vert p(s))-\mathbb{E}_q[\log p(o\mid s)]$.
The expectation is the log likelihood at $\mu_q$ minus
$\pi_o/(2\pi_q)$, the contribution of posterior variance.

The categorical calculation scores one specified action. It assumes a
normalized state belief, column-normalized likelihood and transition
matrices of compatible dimensions, and finite observation log
preferences. The helper projects next-state belief $q'=Bq$ and
observation belief $q_o=Aq'$. It returns both predictions, ambiguity
(the expected entropy of the likelihood columns under $q'$), risk
(the KL from $q_o$ to the softmax of the log preferences), and their
sum. Callers supply valid inputs. DataFitter uses a separate teaching
score of mean log likelihood minus a KL regularizer to a reference
Gaussian. GridWorld minimizes weighted distance to the goal minus a
weighted bonus for unexplored fog. It displays softmax weights of the
negated scores and chooses the minimum-score action deterministically. [DataFitter](../../src/components/interactive/DataFitter.jsx)
and [GridWorld](../../src/components/interactive/GridWorld.jsx).

The numerical unit tests check an exact product and compare free energy
to negative log evidence at the posterior, then compare their difference
to the posterior KL away from the optimum. Both comparisons use Vitest's
ten-digit closeness check. The tests reject zero, negative, NaN, and
infinite precision. The categorical fixture has deterministic transitions
and observations with uniform preferences. It checks the two predicted
distributions and zero ambiguity exactly and checks the total against
$\log 2$ using the default closeness precision.
[Numerical tests](../../src/__tests__/utils/activeInference.test.js).
A separate test renders literal JSX equation attributes with KaTeX and
checks escaping. [Equation tests](../../src/__tests__/modules/equations.test.js).
