import React from "react";
import Header from "../../components/ layout/Header";
import Footer from "../../components/ layout/ Footer";
import SectionTitle from "../../components/common/ SectionTitle";
import Card from "../../components/common/Card";
import NewsCard from "../../components/common/ NewsCard";
import Button from "../../components/common/Button";
import heroImg from "../../ Assets/hero img.png";
import "./Home.css";

const Home = () => {
  return (
    <div>
      <Header />

      <section className="apply-section" aria-labelledby="apply-title">
        <SectionTitle kicker="APPLY ONLINE" title="Apply online now for cards and loans with ease!" />
        <div className="apply-cards">
          <div className="apply-card">
            <span className="apply-text">Apply for a New<br/>Account</span>
          </div>
          <div className="apply-card">
            <span className="apply-text">Apply for a card</span>
          </div>
          <div className="apply-card">
            <span className="apply-text">Apply for a loan or<br/>overdraft</span>
          </div>
        </div>
      </section>

      <section className="lc" aria-labelledby="lc-title">
        <SectionTitle
          title="Learning Center"
          subtitle="Learn more about banking and your finances"
        />
        <div className="lc__grid">
          <Card image={heroImg} title="Buying and making a home" description="Buying a home can be an emotional process, but it’s important to approach it logically." />
          <Card image={heroImg} title="Traveling on a budget" description="Take a vacation without spending a fortune with these helpful tips and tricks." />
          <Card image={heroImg} title="University life tips" description="The impact of a good education can be transformative. Here are some tips." />
        </div>
        <div style={{ textAlign: "center", marginTop: 22 }}>
          <Button>View more</Button>
        </div>
      </section>

      <section className="news" aria-labelledby="news-title">
        <SectionTitle title="News" />
        <NewsCard image={heroImg} meta="08/10/2025 · Commercial International Bank (CIB)" headline="CIB has partnered with CI Capital to successfully close the seventh securitization bond issuance for Halan Consumer Finance, worth EGP 3.4 billion" text="CIB, Egypt’s leading and largest private sector bank, has successfully partnered with CI Capital to complete the seventh issuance for Halan Consumer Finance." />
        <NewsCard image={heroImg} meta="08/09/2025 · Commercial International Bank (CIB)" headline="CIB successfully closes EGP 2.3 billion securitization bond issuance for GlobalCorp Financial Services" text="CIB, the largest private-sector bank, completed its seventh securitization bond issuance for GlobalCorp Financial Services." />
        <NewsCard image={heroImg} meta="21/08/2025 · Commercial International Finance Company (CIFC)" headline="CIFC records EGP 4.1 billion in its first year of operations" text="CIFC, a subsidiary of CIB, delivered remarkable results since its inception in April 2024." />
        <div style={{ textAlign: "center", marginTop: 24 }}>
          <Button>View All News</Button>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Home;


