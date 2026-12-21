"use client";

import { GalleryShell } from "@/components/application/gallery/gallery-shell";
import { useActiveSection } from "@/components/application/gallery/gallery-nav";
import { FINANCE_NAV } from "@/components/application/gallery/site-config";
import { FxHeader, FxSection, FxTile } from "@/components/application/gallery/fx-kit";
import {
  AccountDetails,
  AccountsStack,
  BalanceCalendar,
  BalanceHero,
  CashflowScale,
  EmergencyFund,
  FamilySpace,
  GoalPortrait,
  InterestTicker,
  KidsAllowance,
  MultiCurrency,
  NetWorth,
  OpenAccount,
  Payday,
  PiggyRoundUp,
  RoundUpFeed,
  SavingsJar,
  Statements,
  VaultApy,
} from "@/components/application/finance/fin-accounts";
import {
  AtmFinder,
  ExchangeSwap,
  GiftEnvelope,
  GlobalTransfer,
  InvoiceHold,
  PaymentDeclined,
  PaymentLink,
  PaymentSuccess,
  PhonePay,
  QrPay,
  QuickSend,
  ReceiptPrint,
  RequestKeypad,
  ScheduledWeek,
  SplitBill,
  SwipeToSend,
  TapToPay,
  TransactionFeed,
  TransferTracker,
} from "@/components/application/finance/fin-payments";
import {
  CardControls,
  CardFan,
  CardFlipDetails,
  CardHero,
  CashbackArc,
  CreditScoreGauge,
  FreezeCard,
  LoanCalculator,
  MetalCardAd,
  MortgageEquity,
  NewVirtualCard,
  PayOverTime,
  RewardMultipliers,
  ScoreJourney,
  SpendLimit,
  StatementDue,
  TravelCardBanner,
  Utilisation,
  WalletPocket,
} from "@/components/application/finance/fin-cards";
import {
  AdvisorBooking,
  AllocationDonut,
  AutoInvest,
  Candles,
  CompoundGrowth,
  CryptoCover,
  DividendCalendar,
  EsgImpact,
  GoldTile,
  InvestorClub,
  LiveHolding,
  PortfolioHero,
  PriceAlert,
  RetirementTrack,
  RiskProfile,
  SeedRound,
  SpareChangeSeed,
  TickerStrip,
  Watchlist,
} from "@/components/application/finance/fin-invest";
import {
  BudgetHero,
  CategoryBars,
  CoffeeHabit,
  Envelopes,
  FiftyThirtyTwenty,
  GroceryCompare,
  HousemateLedger,
  IncomeVsSpend,
  MonthInReview,
  NetPay,
  ReceiptScan,
  SafeToSpend,
  SmartNudge,
  SpendCalendar,
  SubscriptionAudit,
  TopMerchants,
  TripBudget,
  WeekChallenge,
  WeeklyPace,
} from "@/components/application/finance/fin-budget";
import {
  AuditTrail,
  BalanceSkeleton,
  BiometricSignIn,
  BusinessHero,
  ClaimTracker,
  EmptyTransactions,
  ExpenseQueue,
  FraudAlert,
  InsuranceBundle,
  InvoiceAging,
  LinkBank,
  OfflineBalance,
  PayrollRun,
  Runway,
  SecurityChecklist,
  ShieldAd,
  StatementReady,
  TaxPot,
  TrustedDevices,
} from "@/components/application/finance/fin-business";

const SECTION_IDS = FINANCE_NAV.map((item) => item.id);
const GRID = "grid gap-6 md:grid-cols-2 xl:grid-cols-12";
const COL = "grid content-start gap-6";

export default function FinancePage() {
  const active = useActiveSection(SECTION_IDS);
  return (
    <GalleryShell activeFormat={active}>
      <div className="fx-page mx-auto max-w-[88rem] px-4 sm:px-6">
        <FxHeader eyebrow="Finance" title="114 finance cards that are easy on the eyes">
          Accounts, payments, cards, investing, budgets, business and security. Photos are high-key and sit under soft tinted veils instead of black overlays, so the light theme stays calm. Every motion names its Disney principle. Money feedback stays under 320ms.
        </FxHeader>

        <FxSection id="fin-accounts" range="01–19" title="Accounts and saving" note="The balance is the product. Nineteen ways to show it: a hero that hides, a jar that fills, a piggy bank that jiggles, an odometer that keeps counting, a family pot and an account-opening ad.">
          <div className={GRID}>
            <FxTile n={1} name="Balance hero · 16:9" motion="Slow in / out" className="md:col-span-2 xl:col-span-8"><BalanceHero /></FxTile>
            <FxTile n={2} name="Accounts stack" motion="Overlapping action" className="xl:col-span-4"><AccountsStack /></FxTile>
            <FxTile n={3} name="Net worth · range" motion="Slow in / out" className="xl:col-span-5"><NetWorth /></FxTile>
            <FxTile n={4} name="Savings jar · tap" motion="Squash & stretch" className="xl:col-span-4"><SavingsJar /></FxTile>
            <FxTile n={5} name="Goal portrait · 3:4" motion="Staging" className="xl:col-span-3"><GoalPortrait /></FxTile>
            <FxTile n={6} name="Round-up piggy · 1:1" motion="Squash & stretch" className="xl:col-span-4"><PiggyRoundUp /></FxTile>
            <FxTile n={7} name="Vault APY · 4:5" motion="Staging" className="xl:col-span-4"><VaultApy /></FxTile>
            <div className={`${COL} xl:col-span-4`}>
              <FxTile n={8} name="Interest odometer" motion="Follow-through"><InterestTicker /></FxTile>
              <FxTile n={9} name="Currency pockets" motion="Timing"><MultiCurrency /></FxTile>
            </div>
            <FxTile n={10} name="Kids allowance · chores" motion="Squash & stretch" className="xl:col-span-4"><KidsAllowance /></FxTile>
            <FxTile n={11} name="Family space · split" motion="Arcs" className="md:col-span-2 xl:col-span-8"><FamilySpace /></FxTile>
            <FxTile n={12} name="Emergency fund ring" motion="Slow in / out" className="xl:col-span-6"><EmergencyFund /></FxTile>
            <FxTile n={13} name="Payday countdown" motion="Anticipation" className="xl:col-span-6"><Payday /></FxTile>
            <FxTile n={14} name="Round-up feed" motion="Follow-through" className="xl:col-span-4"><RoundUpFeed /></FxTile>
            <FxTile n={15} name="Account details · copy" motion="Squash & stretch" className="xl:col-span-4"><AccountDetails /></FxTile>
            <FxTile n={16} name="Statements grid" motion="Timing" className="xl:col-span-4"><Statements /></FxTile>
            <FxTile n={17} name="Balance calendar" motion="Timing" className="xl:col-span-4"><BalanceCalendar /></FxTile>
            <FxTile n={18} name="Cash flow tug" motion="Exaggeration" className="xl:col-span-5"><CashflowScale /></FxTile>
            <FxTile n={19} name="Open account · 3:4 ad" motion="Anticipation" className="xl:col-span-3"><OpenAccount /></FxTile>
          </div>
        </FxSection>

        <FxSection id="fin-payments" range="20–38" title="Payments" note="Money leaving and arriving. A transaction feed. A receipt that prints. A swipe to pay. A bill you split. A payment route on a map. A keypad. A stamp for yes, a shake for no.">
          <div className={GRID}>
            <FxTile n={20} name="Transaction feed" motion="Overlapping action" className="xl:col-span-4"><TransactionFeed /></FxTile>
            <FxTile n={21} name="Receipt print · tall" motion="Timing" className="xl:col-span-4"><ReceiptPrint /></FxTile>
            <div className={`${COL} xl:col-span-4`}>
              <FxTile n={22} name="Swipe to send · drag me" motion="Follow-through"><SwipeToSend /></FxTile>
              <FxTile n={23} name="Exchange swap" motion="Arcs"><ExchangeSwap /></FxTile>
            </div>
            <FxTile n={24} name="Split the bill · 4:3" motion="Arcs" className="xl:col-span-4"><SplitBill /></FxTile>
            <FxTile n={25} name="QR pay · 1:1" motion="Secondary action" className="xl:col-span-4"><QrPay /></FxTile>
            <FxTile n={26} name="Tap to pay" motion="Secondary action" className="xl:col-span-4"><TapToPay /></FxTile>
            <FxTile n={27} name="Phone pay · 9:16" motion="Anticipation" className="xl:col-span-4"><PhonePay /></FxTile>
            <div className={`${COL} md:col-span-2 xl:col-span-8`}>
              <FxTile n={28} name="Transfer tracker · wide" motion="Slow in / out"><TransferTracker /></FxTile>
              <div className="grid gap-6 md:grid-cols-2">
                <FxTile n={29} name="Request keypad" motion="Squash & stretch"><RequestKeypad /></FxTile>
                <FxTile n={30} name="Scheduled week" motion="Pose to pose"><ScheduledWeek /></FxTile>
              </div>
            </div>
            <FxTile n={31} name="Invoice · hold to pay" motion="Anticipation" className="xl:col-span-4"><InvoiceHold /></FxTile>
            <FxTile n={32} name="ATM finder map" motion="Secondary action" className="xl:col-span-4"><AtmFinder /></FxTile>
            <FxTile n={33} name="Payment sent" motion="Exaggeration" className="xl:col-span-4"><PaymentSuccess /></FxTile>
            <FxTile n={34} name="Declined · retry" motion="Exaggeration" className="xl:col-span-4"><PaymentDeclined /></FxTile>
            <FxTile n={35} name="Quick send" motion="Squash & stretch" className="xl:col-span-4"><QuickSend /></FxTile>
            <FxTile n={36} name="Send abroad · 3:4" motion="Overlapping action" className="xl:col-span-4"><GlobalTransfer /></FxTile>
            <FxTile n={37} name="Gift envelope · open me" motion="Arcs · 3D" className="xl:col-span-6"><GiftEnvelope /></FxTile>
            <FxTile n={38} name="Payment link" motion="Squash & stretch" className="xl:col-span-6"><PaymentLink /></FxTile>
          </div>
        </FxSection>

        <FxSection id="fin-cards" range="39–57" title="Cards and credit" note="Card faces are drawn in CSS, so they follow the theme. Cards float, flip, frost over, tuck into a pocket, fan out and deal from a deck. Each card answers one question.">
          <div className={GRID}>
            <FxTile n={39} name="Card hero · split" motion="Slow in / out" className="md:col-span-2 xl:col-span-8"><CardHero /></FxTile>
            <FxTile n={40} name="Flip for details" motion="Arcs · 3D" className="xl:col-span-4"><CardFlipDetails /></FxTile>
            <FxTile n={41} name="Freeze card" motion="Staging" className="xl:col-span-4"><FreezeCard /></FxTile>
            <FxTile n={42} name="Wallet pocket · hover" motion="Overlapping action" className="xl:col-span-4"><WalletPocket /></FxTile>
            <FxTile n={43} name="Card fan · 1:1" motion="Arcs" className="xl:col-span-4"><CardFan /></FxTile>
            <FxTile n={44} name="Spending limit" motion="Slow in / out" className="xl:col-span-4"><SpendLimit /></FxTile>
            <FxTile n={45} name="Card controls" motion="Static" className="xl:col-span-4"><CardControls /></FxTile>
            <FxTile n={46} name="Cashback · 4:5" motion="Arcs" className="xl:col-span-4"><CashbackArc /></FxTile>
            <FxTile n={47} name="Points multipliers" motion="Follow-through" className="xl:col-span-4"><RewardMultipliers /></FxTile>
            <FxTile n={48} name="Credit score gauge" motion="Slow in / out" className="xl:col-span-4"><CreditScoreGauge /></FxTile>
            <FxTile n={49} name="Score journey · 3:4" motion="Slow in / out" className="xl:col-span-4"><ScoreJourney /></FxTile>
            <div className={`${COL} xl:col-span-4`}>
              <FxTile n={50} name="Utilisation ring" motion="Slow in / out"><Utilisation /></FxTile>
              <FxTile n={51} name="Statement due" motion="Timing"><StatementDue /></FxTile>
            </div>
            <FxTile n={52} name="Pay over time" motion="Timing" className="xl:col-span-4"><PayOverTime /></FxTile>
            <FxTile n={53} name="Virtual cards · deal" motion="Pose to pose" className="xl:col-span-4"><NewVirtualCard /></FxTile>
            <FxTile n={54} name="Travel banner · 21:9" motion="Overlapping action" className="md:col-span-2 xl:col-span-12"><TravelCardBanner /></FxTile>
            <FxTile n={55} name="Metal ad · 4:5" motion="Anticipation" className="xl:col-span-3"><MetalCardAd /></FxTile>
            <FxTile n={56} name="Loan calculator" motion="Timing" className="xl:col-span-4"><LoanCalculator /></FxTile>
            <FxTile n={57} name="Mortgage equity · split" motion="Slow in / out" className="md:col-span-2 xl:col-span-5"><MortgageEquity /></FxTile>
          </div>
        </FxSection>

        <FxSection id="fin-invest" range="58–76" title="Investing" note="Charts as cards, each in a different form: area, donut, candles, ticker tape, odometer, stacked growth and a risk bar that reflows. Live numbers tick. Reveals take 900–1400 ms and play once.">
          <div className={GRID}>
            <FxTile n={58} name="Portfolio hero · 21:9" motion="Slow in / out" className="md:col-span-2 xl:col-span-12"><PortfolioHero /></FxTile>
            <FxTile n={59} name="Allocation donut" motion="Overlapping action" className="xl:col-span-5"><AllocationDonut /></FxTile>
            <FxTile n={60} name="Candlesticks" motion="Follow-through" className="xl:col-span-7"><Candles /></FxTile>
            <FxTile n={61} name="Ticker tape · wide" motion="Secondary action" className="md:col-span-2 xl:col-span-12"><TickerStrip /></FxTile>
            <FxTile n={62} name="Live holding" motion="Follow-through" className="xl:col-span-4"><LiveHolding /></FxTile>
            <FxTile n={63} name="Watchlist" motion="Squash & stretch" className="xl:col-span-4"><Watchlist /></FxTile>
            <FxTile n={64} name="Compound growth" motion="Slow in / out" className="xl:col-span-4"><CompoundGrowth /></FxTile>
            <FxTile n={65} name="Dividend calendar" motion="Overlapping action" className="xl:col-span-4"><DividendCalendar /></FxTile>
            <FxTile n={66} name="Risk profile" motion="Slow in / out" className="xl:col-span-4"><RiskProfile /></FxTile>
            <FxTile n={67} name="Auto-invest ring" motion="Anticipation" className="xl:col-span-4"><AutoInvest /></FxTile>
            <FxTile n={68} name="Gold · 1:1" motion="Follow-through" className="xl:col-span-4"><GoldTile /></FxTile>
            <FxTile n={69} name="Crypto cover · 4:5" motion="Staging" className="xl:col-span-4"><CryptoCover /></FxTile>
            <FxTile n={70} name="Retirement track" motion="Slow in / out" className="xl:col-span-4"><RetirementTrack /></FxTile>
            <FxTile n={71} name="Adviser booking · split" motion="Anticipation" className="md:col-span-2 xl:col-span-6"><AdvisorBooking /></FxTile>
            <FxTile n={72} name="ESG impact" motion="Follow-through" className="xl:col-span-3"><EsgImpact /></FxTile>
            <FxTile n={73} name="Price alert" motion="Secondary action" className="xl:col-span-3"><PriceAlert /></FxTile>
            <FxTile n={74} name="Seed round" motion="Follow-through" className="md:col-span-2 xl:col-span-6"><SeedRound /></FxTile>
            <FxTile n={75} name="Investor club" motion="Arcs" className="xl:col-span-3"><InvestorClub /></FxTile>
            <FxTile n={76} name="Spare change grows" motion="Squash & stretch" className="xl:col-span-3"><SpareChangeSeed /></FxTile>
          </div>
        </FxSection>

        <FxSection id="fin-budget" range="77–95" title="Budgeting" note="Budgets are about the next decision, not last month. Rings. Envelopes that fill and empty. A latte line. A calendar of days. Subscriptions you can cancel. One clear insight.">
          <div className={GRID}>
            <FxTile n={77} name="Budget hero · split" motion="Overlapping action" className="md:col-span-2 xl:col-span-8"><BudgetHero /></FxTile>
            <FxTile n={78} name="Category bars" motion="Follow-through" className="xl:col-span-4"><CategoryBars /></FxTile>
            <FxTile n={79} name="Safe to spend" motion="Slow in / out" className="xl:col-span-4"><SafeToSpend /></FxTile>
            <FxTile n={80} name="Coffee habit · 1:1" motion="Squash & stretch" className="xl:col-span-4"><CoffeeHabit /></FxTile>
            <FxTile n={81} name="Subscriptions · 9:16" motion="Timing" className="xl:col-span-4"><SubscriptionAudit /></FxTile>
            <FxTile n={82} name="Spend calendar" motion="Timing" className="xl:col-span-4"><SpendCalendar /></FxTile>
            <FxTile n={83} name="Groceries compare" motion="Follow-through" className="xl:col-span-4"><GroceryCompare /></FxTile>
            <FxTile n={84} name="Envelopes · tap" motion="Follow-through" className="xl:col-span-4"><Envelopes /></FxTile>
            <FxTile n={85} name="Housemate ledger" motion="Overlapping action" className="xl:col-span-4"><HousemateLedger /></FxTile>
            <FxTile n={86} name="Spending pace" motion="Slow in / out" className="xl:col-span-4"><WeeklyPace /></FxTile>
            <FxTile n={87} name="Top merchants" motion="Overlapping action" className="xl:col-span-4"><TopMerchants /></FxTile>
            <FxTile n={88} name="Trip budget · split" motion="Timing" className="md:col-span-2 xl:col-span-8"><TripBudget /></FxTile>
            <FxTile n={89} name="52-week challenge" motion="Squash & stretch" className="xl:col-span-4"><WeekChallenge /></FxTile>
            <FxTile n={90} name="In vs out" motion="Overlapping action" className="xl:col-span-5"><IncomeVsSpend /></FxTile>
            <FxTile n={91} name="Receipt scan" motion="Secondary action" className="xl:col-span-4"><ReceiptScan /></FxTile>
            <FxTile n={92} name="Smart nudge" motion="Staging" className="xl:col-span-3"><SmartNudge /></FxTile>
            <FxTile n={93} name="Take-home pay" motion="Slow in / out" className="xl:col-span-4"><NetPay /></FxTile>
            <FxTile n={94} name="50/30/20 · 1:1" motion="Follow-through" className="xl:col-span-4"><FiftyThirtyTwenty /></FxTile>
            <FxTile n={95} name="Month in review" motion="Overlapping action" className="xl:col-span-4"><MonthInReview /></FxTile>
          </div>
        </FxSection>

        <FxSection id="fin-business" range="96–114" title="Business, security and edges" note="Where money gets serious: payroll you approve, claims, fraud checks, fingerprint login and device trust. The section ends on the edge states people skip (empty, loading, offline) and the year-end document.">
          <div className={GRID}>
            <FxTile n={96} name="Business hero · 21:9" motion="Slow in / out" className="md:col-span-2 xl:col-span-12"><BusinessHero /></FxTile>
            <FxTile n={97} name="Payroll · hold" motion="Anticipation" className="xl:col-span-4"><PayrollRun /></FxTile>
            <FxTile n={98} name="Expense queue" motion="Pose to pose" className="xl:col-span-4"><ExpenseQueue /></FxTile>
            <FxTile n={99} name="Runway" motion="Timing" className="xl:col-span-4"><Runway /></FxTile>
            <FxTile n={100} name="Receivables aging" motion="Follow-through" className="xl:col-span-4"><InvoiceAging /></FxTile>
            <div className={`${COL} xl:col-span-4`}>
              <FxTile n={101} name="Tax pot" motion="Follow-through"><TaxPot /></FxTile>
              <FxTile n={102} name="Audit log" motion="Overlapping action"><AuditTrail /></FxTile>
            </div>
            <FxTile n={103} name="Insurance bundle" motion="Timing" className="xl:col-span-4"><InsuranceBundle /></FxTile>
            <FxTile n={104} name="Claim tracker" motion="Pose to pose" className="xl:col-span-4"><ClaimTracker /></FxTile>
            <FxTile n={105} name="Fraud alert" motion="Staging" className="xl:col-span-4"><FraudAlert /></FxTile>
            <FxTile n={106} name="Biometric · hold · 1:1" motion="Anticipation" className="xl:col-span-4"><BiometricSignIn /></FxTile>
            <FxTile n={107} name="Security checklist" motion="Squash & stretch" className="xl:col-span-4"><SecurityChecklist /></FxTile>
            <FxTile n={108} name="Protection ad · 3:4" motion="Anticipation" className="xl:col-span-4"><ShieldAd /></FxTile>
            <FxTile n={109} name="Trusted devices" motion="Static" className="xl:col-span-4"><TrustedDevices /></FxTile>
            <FxTile n={110} name="Link a bank" motion="Staging" className="xl:col-span-4"><LinkBank /></FxTile>
            <FxTile n={111} name="Empty · no activity" motion="Slow in / out" className="xl:col-span-4"><EmptyTransactions /></FxTile>
            <FxTile n={112} name="Skeleton · real heights" motion="Static" className="xl:col-span-4"><BalanceSkeleton /></FxTile>
            <FxTile n={113} name="Offline · last known" motion="Static" className="xl:col-span-4"><OfflineBalance /></FxTile>
            <FxTile n={114} name="Year-end pack" motion="Staging" className="xl:col-span-4"><StatementReady /></FxTile>
          </div>
        </FxSection>
      </div>
    </GalleryShell>
  );
}
