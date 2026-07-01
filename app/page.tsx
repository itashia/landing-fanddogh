"use client";

import { useState, useEffect } from "react";

export default function Home() {
  const [isDark, setIsDark] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", isDark);
  }, [isDark]);

  const featuresCore = [
    { icon: "🤖", title: "مشاور هوش مصنوعی", desc: "قلب تپنده فندق! پاسخ به سوالات درسی، برنامه‌ریزی، تحلیل عملکرد و انگیزه دادن با گفتگوی طبیعی." },
    { icon: "📅", title: "برنامه‌ریزی هوشمند", desc: "تولید برنامه روزانه، هفتگی و ماهانه با هوش مصنوعی. جبران عقب‌افتادگی و برنامه‌ریزی دوران جمع‌بندی." },
    { icon: "✅", title: "مدیریت تسک‌ها", desc: "تیک زدن، درصد پیشرفت، زمان واقعی و ثبت دقیق مطالعه، تست، مرور و حتی استراحت و خواب." },
  ];

  const featuresAnalytics = [
    { icon: "📈", title: "داشبورد و گزارش", desc: "ساعات مطالعه، میانگین روزانه، نمودار رشد، بهترین و بدترین روزها و روند کامل پیشرفت شما." },
    { icon: "📊", title: "تحلیل آزمون", desc: "ثبت آزمون‌های قلمچی، گزینه دو و... تشخیص اینکه مشکل از زمان، بی‌دقتی یا ضعف آموزشی است." },
    { icon: "🧠", title: "تحلیل حافظه و مرور", desc: "بر اساس منحنی فراموشی، هوش مصنوعی زمان دقیق مرور را به شما پیشنهاد می‌دهد." },
  ];

  const featuresMotivation = [
    { icon: "🔥", title: "سیستم استریک", desc: "رکورد روزهای متوالی مطالعه، رکورد ماه و سال. حفظ انگیزه برای پایداری." },
    { icon: "🏅", title: "دستاوردها", desc: "کسب مدال برای اولین هفته کامل، ۱۰۰ ساعت مطالعه، ۱۰۰۰ تست و رشد‌های عالی." },
    { icon: "❤️", title: "سیستم انگیزشی", desc: "پیام‌های روزانه، نقل قول‌های الهام‌بخش و تحلیل لحظه‌ای حال روحی شما." },
  ];

  const roadmaps = [
    "📷 تصحیح پاسخ‌برگ با دوربین", "🧮 برنامه‌ریزی بر اساس زمان آزاد", "🎙️ مشاور صوتی هوش مصنوعی", "🏆 لیگ و رقابت بین دانش‌آموزان"
  ];

  return (
    <div className="min-h-screen bg-background text-foreground transition-colors duration-500 overflow-x-hidden">
      
      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-xl border-b border-border/50 shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-3xl animate-bounce">🌰</span>
            <span className="font-heading text-xl text-navy dark:text-yellow font-bold tracking-tight">فندق</span>
          </div>
          
          <div className="hidden md:flex items-center gap-8 text-sm font-semibold">
            <a href="#features" className="hover:text-primary transition-all duration-300 hover:scale-105">امکانات</a>
            <a href="#analytics" className="hover:text-primary transition-all duration-300 hover:scale-105">تحلیل</a>
            <a href="#roadmap" className="hover:text-primary transition-all duration-300 hover:scale-105">نقشه راه</a>
            <a href="#pricing" className="hover:text-primary transition-all duration-300 hover:scale-105">اشتراک</a>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setIsDark(!isDark)}
              className="p-2 rounded-full bg-secondary/20 hover:bg-secondary/40 transition-all duration-300 hover:scale-110"
              aria-label="Toggle Theme"
            >
              {isDark ? (
                <svg className="w-5 h-5 text-yellow" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" /></svg>
              ) : (
                <svg className="w-5 h-5 text-navy" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" /></svg>
              )}
            </button>
            <button className="hidden sm:inline-flex bg-gradient-to-r from-navy to-brown dark:from-yellow dark:to-orange text-white dark:text-navy px-6 py-2.5 rounded-full text-sm font-bold hover:shadow-xl hover:scale-105 transition-all duration-300">
              دانلود اپلیکیشن
            </button>
            
            {/* Mobile Menu Button */}
            <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="md:hidden p-2 hover:bg-secondary/20 rounded-lg transition-colors">
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" /></svg>
            </button>
          </div>
        </div>
        
        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-background/95 backdrop-blur-xl border-b border-border p-4 space-y-3 animate-fadeIn">
            <a href="#features" onClick={() => setMobileMenuOpen(false)} className="block py-2.5 px-4 font-semibold hover:bg-secondary/20 rounded-lg transition-colors">امکانات</a>
            <a href="#analytics" onClick={() => setMobileMenuOpen(false)} className="block py-2.5 px-4 font-semibold hover:bg-secondary/20 rounded-lg transition-colors">تحلیل</a>
            <a href="#roadmap" onClick={() => setMobileMenuOpen(false)} className="block py-2.5 px-4 font-semibold hover:bg-secondary/20 rounded-lg transition-colors">نقشه راه</a>
            <a href="#pricing" onClick={() => setMobileMenuOpen(false)} className="block py-2.5 px-4 font-semibold hover:bg-secondary/20 rounded-lg transition-colors">اشتراک</a>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 relative">
        {/* Background Gradients */}
        <div className="absolute top-20 left-1/4 w-96 h-96 bg-yellow/20 dark:bg-yellow/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-10 right-1/4 w-96 h-96 bg-green/20 dark:bg-green/10 rounded-full blur-3xl animate-pulse" style={{animationDelay: '2s'}}></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <div className="inline-flex items-center gap-2 bg-secondary/20 text-secondary-foreground px-4 py-1.5 rounded-full text-sm font-bold mb-6 border border-secondary/30 backdrop-blur-sm">
            <span className="w-2 h-2 bg-green rounded-full animate-ping"></span>
            به زودی روی موبایل و وب
          </div>
          
          <h1 className="font-heading text-4xl sm:text-5xl md:text-7xl font-bold leading-tight mb-6">
            فندق،
            <br />
            <span className="bg-gradient-to-l from-yellow via-tan to-green bg-clip-text text-transparent">
              سیستم عامل کنکور
            </span>
          </h1>
          
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed">
            فقط یک اپلیکیشن مشاوره نیست؛ فندق تمام چیزی است که از شروع سال تا روز کنکور نیاز دارید. 
            برنامه‌ریزی، تحلیل، پیگیری و مشاوره با قدرت هوش مصنوعی.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-gradient-to-r from-navy to-brown dark:from-yellow dark:to-orange text-white dark:text-navy px-8 py-4 rounded-full text-lg font-bold shadow-2xl hover:scale-105 transition-transform duration-300 border-b-4 border-brown/50 dark:border-brown/30">
              شروع رایگان
            </button>
            <button className="bg-card border-2 border-border px-8 py-4 rounded-full text-lg font-bold hover:bg-secondary/10 transition-all duration-300 hover:scale-105 flex items-center justify-center gap-2">
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
              تماشای دمو
            </button>
          </div>

          {/* Hero UI Mockup */}
          <div className="mt-16 relative">
            <div className="bg-card border border-border rounded-2xl shadow-2xl p-4 max-w-4xl mx-auto transform rotate-1 hover:rotate-0 transition-all duration-500 hover:shadow-3xl">
              <div className="bg-gradient-to-br from-background to-secondary/5 rounded-xl h-[300px] sm:h-[400px] flex flex-col items-center justify-center relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-b from-transparent to-navy/5 dark:to-navy/20"></div>
                {/* Mock Dashboard Elements */}
                <div className="grid grid-cols-3 gap-4 p-6 w-full max-w-lg relative z-10">
                  <div className="bg-yellow/20 dark:bg-yellow/10 h-24 rounded-xl flex flex-col items-center justify-center border border-yellow/30 backdrop-blur-sm hover:scale-105 transition-transform duration-300">
                    <span className="text-2xl font-bold text-yellow">۴.۵</span>
                    <span className="text-xs text-muted-foreground">ساعت مطالعه</span>
                  </div>
                  <div className="bg-green/20 dark:bg-green/10 h-24 rounded-xl flex flex-col items-center justify-center border border-green/30 backdrop-blur-sm hover:scale-105 transition-transform duration-300">
                    <span className="text-2xl font-bold text-green">۸۵٪</span>
                    <span className="text-xs text-muted-foreground">پیشرفت</span>
                  </div>
                  <div className="bg-tan/20 dark:bg-tan/10 h-24 rounded-xl flex flex-col items-center justify-center border border-tan/30 backdrop-blur-sm hover:scale-105 transition-transform duration-300">
                    <span className="text-2xl font-bold text-tan">۱۲۰</span>
                    <span className="text-xs text-muted-foreground">تست امروز</span>
                  </div>
                </div>
                <div className="w-full max-w-lg px-6 mt-4 relative z-10">
                  <div className="w-full bg-secondary/30 h-4 rounded-full overflow-hidden">
                    <div className="bg-gradient-to-l from-green to-light-green h-full w-3/4 rounded-full animate-pulse"></div>
                  </div>
                  <div className="flex justify-between mt-2 text-xs text-muted-foreground">
                    <span>برنامه امروز</span>
                    <span>۷۵٪ انجام شده</span>
                  </div>
                </div>
              </div>
            </div>
            {/* Decorative elements behind mockup */}
            <div className="absolute -z-10 top-4 left-4 right-4 h-full bg-navy/10 dark:bg-yellow/5 rounded-2xl blur-xl"></div>
          </div>
        </div>
      </section>

      {/* Features Section 1: Core */}
      <section id="features" className="py-20 bg-gradient-to-b from-secondary/5 via-transparent to-secondary/5 dark:from-navy/30 dark:via-transparent dark:to-navy/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-green font-bold text-sm uppercase tracking-wider border border-green/20 px-4 py-1.5 rounded-full bg-green/5">هسته اصلی</span>
            <h2 className="font-heading text-3xl md:text-5xl font-bold mt-4 mb-4">همه چیز هوشمند است</h2>
            <p className="text-muted-foreground max-w-xl mx-auto">هوش مصنوعی فندق مانند یک مشاور باتجربه، تمام کارهای طاقت‌فرسا را برای شما انجام می‌دهد.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {featuresCore.map((feature, i) => (
              <div key={i} className="group bg-card border border-border p-8 rounded-3xl hover:shadow-2xl hover:border-yellow/50 transition-all duration-500 hover:-translate-y-3 hover:bg-gradient-to-b from-card to-yellow/5">
                <div className="w-16 h-16 bg-yellow/10 dark:bg-yellow/20 rounded-2xl flex items-center justify-center text-3xl mb-6 group-hover:scale-110 transition-transform duration-300 group-hover:rotate-3">
                  {feature.icon}
                </div>
                <h3 className="font-heading text-xl mb-3 group-hover:text-yellow transition-colors duration-300">{feature.title}</h3>
                <p className="text-muted-foreground leading-relaxed text-sm">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section 2: Analytics */}
      <section id="analytics" className="py-20 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-green/5 to-transparent"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <span className="text-tan font-bold text-sm uppercase tracking-wider border border-tan/20 px-4 py-1.5 rounded-full bg-tan/5">تحلیل و آمار</span>
              <h2 className="font-heading text-3xl md:text-5xl font-bold mt-4 mb-6">بدون تحلیل، <br/>پیشرفتی نیست</h2>
              <p className="text-muted-foreground leading-relaxed mb-8">داشبورد فندق به شما نشان می‌دهد که کجا هستید، چقدر پیشرفت کرده‌اید و دقیقاً باید چه کار کنید.</p>
              
              <div className="space-y-4">
                {featuresAnalytics.map((item, i) => (
                  <div key={i} className="flex items-start gap-4 bg-card p-4 rounded-2xl border border-border hover:border-green/50 transition-all duration-300 hover:shadow-lg hover:bg-gradient-to-r from-card to-green/5 group">
                    <span className="text-2xl mt-1 group-hover:scale-110 transition-transform duration-300">{item.icon}</span>
                    <div>
                      <h4 className="font-bold mb-1 group-hover:text-green transition-colors duration-300">{item.title}</h4>
                      <p className="text-sm text-muted-foreground">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            {/* Visual Chart Representation */}
            <div className="bg-card border border-border p-6 rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-500 hover:scale-[1.02]">
              <div className="flex justify-between items-center mb-6">
                <h4 className="font-bold">روند پیشرفت ریاضی</h4>
                <span className="text-xs text-green bg-green/10 px-3 py-1 rounded-full font-bold animate-pulse">+۲۴٪ رشد</span>
              </div>
              <div className="flex items-end gap-3 h-48">
                {[40, 55, 35, 70, 65, 85, 90].map((h, i) => (
                  <div key={i} className="flex-1 bg-gradient-to-t from-navy via-green to-light-green dark:from-yellow dark:via-green dark:to-light-green rounded-t-lg opacity-80 hover:opacity-100 transition-all duration-300 hover:scale-y-105 relative group"
                    style={{ height: `${h}%` }}>
                    <span className="absolute -top-6 left-1/2 -translate-x-1/2 text-xs font-bold opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      {h}٪
                    </span>
                  </div>
                ))}
              </div>
              <div className="flex justify-between mt-4 text-xs text-muted-foreground">
                <span>شنبه</span><span>یکشنبه</span><span>دوشنبه</span><span>سه‌شنبه</span><span>چهارشنبه</span><span>پنجشنبه</span><span>جمعه</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section 3: Motivation & Ecosystem */}
      <section className="py-20 bg-gradient-to-br from-navy via-brown/20 to-navy dark:from-card dark:via-navy/50 dark:to-card text-white dark:text-foreground relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-navy via-brown/20 to-navy dark:from-card dark:via-navy/50 dark:to-card"></div>
        <div className="absolute top-10 right-10 w-64 h-64 bg-yellow/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-10 left-10 w-64 h-64 bg-green/10 rounded-full blur-3xl animate-pulse" style={{animationDelay: '2s'}}></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16">
            <span className="text-yellow font-bold text-sm uppercase tracking-wider border border-yellow/20 px-4 py-1.5 rounded-full bg-yellow/5">انگیزه و اکوسیستم</span>
            <h2 className="font-heading text-3xl md:text-5xl font-bold mt-4 mb-4 text-white dark:text-foreground">مسیر کنکور تنهایی نیست</h2>
            <p className="text-white/70 dark:text-muted-foreground max-w-xl mx-auto">با سیستم گیمیفیکیشن و انگیزشی فندق، حال روحی‌تان همیشه در بالاترین سطح می‌ماند.</p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuresMotivation.map((feature, i) => (
              <div key={i} className="bg-white/10 dark:bg-navy/50 backdrop-blur-sm border border-white/20 dark:border-border p-8 rounded-3xl hover:bg-white/20 dark:hover:bg-navy/70 transition-all duration-500 hover:scale-105 hover:shadow-2xl">
                <span className="text-4xl mb-4 block hover:rotate-12 transition-transform duration-300">{feature.icon}</span>
                <h3 className="font-heading text-xl mb-3 text-white dark:text-foreground">{feature.title}</h3>
                <p className="text-white/80 dark:text-muted-foreground text-sm leading-relaxed">{feature.desc}</p>
              </div>
            ))}
            
            {/* Extra Ecosystem Card */}
            <div className="sm:col-span-2 lg:col-span-1 bg-white/10 dark:bg-navy/50 backdrop-blur-sm border border-white/20 dark:border-border p-8 rounded-3xl flex flex-col justify-between hover:bg-white/20 dark:hover:bg-navy/70 transition-all duration-500 hover:scale-105 hover:shadow-2xl">
              <div>
                <span className="text-4xl mb-4 block">📱</span>
                <h3 className="font-heading text-xl mb-3 text-white dark:text-foreground">همگام‌سازی بی‌نقص</h3>
                <p className="text-white/80 dark:text-muted-foreground text-sm leading-relaxed">وب، اندروید و iOS. اطلاعات شما در تمام دستگاه‌ها به صورت لحظه‌ای سینک می‌شود.</p>
              </div>
              <div className="flex gap-3 mt-6 flex-wrap">
                <div className="bg-white/20 dark:bg-navy px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2 hover:bg-white/30 dark:hover:bg-navy/80 transition-colors">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z"/></svg>
                  iOS
                </div>
                <div className="bg-white/20 dark:bg-navy px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2 hover:bg-white/30 dark:hover:bg-navy/80 transition-colors">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M17.523 2.186l-5.396 9.343 5.927 5.927-7.614 4.358 5.396-9.343-5.927-5.927z"/></svg>
                  Android
                </div>
                <div className="bg-white/20 dark:bg-navy px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2 hover:bg-white/30 dark:hover:bg-navy/80 transition-colors">
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9"/></svg>
                  Web
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Roadmap Section */}
      <section id="roadmap" className="py-20 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-brown/5 to-transparent"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <span className="text-brown font-bold text-sm uppercase tracking-wider border border-brown/20 px-4 py-1.5 rounded-full bg-brown/5">آینده فندق</span>
          <h2 className="font-heading text-3xl md:text-5xl font-bold mt-4 mb-12">نقشه راه ما</h2>
          
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {roadmaps.map((item, i) => (
              <div key={i} className="bg-card border border-dashed border-2 border-border p-6 rounded-2xl hover:border-yellow transition-all duration-500 hover:scale-105 hover:shadow-2xl group">
                <p className="font-bold text-lg mb-2 text-3xl">{item.slice(0, 2)}</p>
                <p className="text-sm text-muted-foreground group-hover:text-foreground transition-colors duration-300">{item.slice(3)}</p>
                <span className="inline-block mt-4 text-xs bg-yellow/10 text-yellow px-3 py-1 rounded-full font-bold animate-pulse">به زودی</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-20 bg-gradient-to-b from-secondary/5 via-transparent to-secondary/5 dark:from-navy/30 dark:via-transparent dark:to-navy/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-light-green font-bold text-sm uppercase tracking-wider border border-light-green/20 px-4 py-1.5 rounded-full bg-light-green/5">اشتراک‌ها</span>
            <h2 className="font-heading text-3xl md:text-5xl font-bold mt-4 mb-4">طرح مناسب خودت رو انتخاب کن</h2>
            <p className="text-muted-foreground max-w-xl mx-auto">بدون هزینه پنهان، لغو آزاد در هر لحظه.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {/* Plan 1 */}
            <div className="bg-card border border-border p-8 rounded-3xl flex flex-col hover:shadow-2xl hover:scale-105 transition-all duration-500 hover:border-yellow/50">
              <h3 className="font-heading text-xl mb-2">ماهانه</h3>
              <p className="text-muted-foreground text-sm mb-6">برای شروع و آشنایی</p>
              <div className="mb-6">
                <span className="text-4xl font-bold font-heading">۱۵۰</span>
                <span className="text-muted-foreground text-sm mr-1">هزار تومان / ماه</span>
              </div>
              <ul className="space-y-3 text-sm mb-8 flex-1">
                <li className="flex items-center gap-2"><span className="text-green text-lg">✓</span> دسترسی به AI مشاور</li>
                <li className="flex items-center gap-2"><span className="text-green text-lg">✓</span> برنامه‌ریزی هوشمند</li>
                <li className="flex items-center gap-2 text-muted-foreground"><span className="text-lg">✕</span> تحلیل حافظه</li>
              </ul>
              <button className="w-full py-3 rounded-full border-2 border-navy dark:border-yellow text-navy dark:text-yellow font-bold hover:bg-gradient-to-r hover:from-navy hover:to-brown hover:text-white dark:hover:from-yellow dark:hover:to-orange dark:hover:text-navy transition-all duration-300">
                انتخاب طرح
              </button>
            </div>

            {/* Plan 2 (Featured) */}
            <div className="bg-gradient-to-br from-navy to-brown dark:from-yellow dark:to-orange text-white dark:text-navy p-8 rounded-3xl flex flex-col transform md:scale-105 shadow-2xl border-4 border-yellow dark:border-navy relative">
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-yellow dark:bg-navy text-navy dark:text-yellow px-4 py-1 rounded-full text-xs font-bold animate-pulse">
                پیشنهاد ویژه
              </div>
              <h3 className="font-heading text-xl mb-2">تا پایان کنکور</h3>
              <p className="text-white/70 dark:text-navy/70 text-sm mb-6">بهترین گزینه برای رتبه برتر</p>
              <div className="mb-6">
                <span className="text-4xl font-bold font-heading">۸۵۰</span>
                <span className="text-white/70 dark:text-navy/70 text-sm mr-1">هزار تومان</span>
              </div>
              <ul className="space-y-3 text-sm mb-8 flex-1">
                <li className="flex items-center gap-2"><span className="text-lg">✓</span> تمام امکانات ماهانه</li>
                <li className="flex items-center gap-2"><span className="text-lg">✓</span> تحلیل حافظه و مرور</li>
                <li className="flex items-center gap-2"><span className="text-lg">✓</span> پشتیبانی اولویت‌دار</li>
              </ul>
              <button className="w-full py-3 rounded-full bg-white dark:bg-navy text-navy dark:text-yellow font-bold hover:shadow-2xl hover:scale-105 transition-all duration-300">
                شروع همین الان
              </button>
            </div>

            {/* Plan 3 */}
            <div className="bg-card border border-border p-8 rounded-3xl flex flex-col hover:shadow-2xl hover:scale-105 transition-all duration-500 hover:border-yellow/50">
              <h3 className="font-heading text-xl mb-2">سالانه</h3>
              <p className="text-muted-foreground text-sm mb-6">ارزشمند و اقتصادی</p>
              <div className="mb-6">
                <span className="text-4xl font-bold font-heading">۱ میلیون</span>
                <span className="text-muted-foreground text-sm mr-1">تومان / سال</span>
              </div>
              <ul className="space-y-3 text-sm mb-8 flex-1">
                <li className="flex items-center gap-2"><span className="text-green text-lg">✓</span> تمام امکانات ماهانه</li>
                <li className="flex items-center gap-2"><span className="text-green text-lg">✓</span> ۳ ماه هدیه</li>
                <li className="flex items-center gap-2 text-muted-foreground"><span className="text-lg">✕</span> پشتیبانی اولویت‌دار</li>
              </ul>
              <button className="w-full py-3 rounded-full border-2 border-navy dark:border-yellow text-navy dark:text-yellow font-bold hover:bg-gradient-to-r hover:from-navy hover:to-brown hover:text-white dark:hover:from-yellow dark:hover:to-orange dark:hover:text-navy transition-all duration-300">
                انتخاب طرح
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-yellow via-tan to-green opacity-20 dark:opacity-10"></div>
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmZmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNSI+PHBhdGggZD0iTTM2IDM0djItSDI0di0yaDEyek0zNiAyNHYySDI0di0yaDEyeiIvPjwvZz48L2c+PC9zdmc+')] opacity-10"></div>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h2 className="font-heading text-3xl md:text-6xl font-bold mb-6">رویای قبولی رو <br className="hidden sm:block"/>واقعی کن</h2>
          <p className="text-muted-foreground text-lg mb-10 max-w-2xl mx-auto">
            هزاران دانش‌آموز همین الان در فندق برنامه‌ریزی می‌کنند. با یک سیستم هوشمند، دیگر هیچ روزی را از دست ندهید.
          </p>
          <button className="bg-gradient-to-r from-navy to-brown dark:from-yellow dark:to-orange text-white dark:text-navy px-10 py-5 rounded-full text-xl font-bold shadow-2xl hover:scale-110 transition-all duration-300 border-b-4 border-brown/50 dark:border-brown/30">
            همین الان رایگان شروع کن 🚀
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-card border-t border-border py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <span className="text-2xl animate-bounce">🌰</span>
                <span className="font-heading text-lg text-navy dark:text-yellow font-bold">فندق</span>
              </div>
              <p className="text-sm text-muted-foreground">سیستم عامل هوشمند کنکور. از شروع تا قبولی همراه شماست.</p>
            </div>
            <div>
              <h4 className="font-heading mb-4">محصول</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#features" className="hover:text-foreground transition-colors hover:pr-2">امکانات</a></li>
                <li><a href="#pricing" className="hover:text-foreground transition-colors hover:pr-2">قیمت‌ها</a></li>
                <li><a href="#roadmap" className="hover:text-foreground transition-colors hover:pr-2">نقشه راه</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-heading mb-4">پشتیبانی</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-foreground transition-colors hover:pr-2">تماس با ما</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors hover:pr-2">سوالات متداول</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors hover:pr-2">قوانین و مقررات</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-heading mb-4">شبکه‌های اجتماعی</h4>
              <div className="flex gap-3">
                <a href="#" className="w-10 h-10 bg-secondary/20 rounded-full flex items-center justify-center hover:bg-secondary/40 transition-all duration-300 hover:scale-110 text-lg">𝕏</a>
                <a href="#" className="w-10 h-10 bg-secondary/20 rounded-full flex items-center justify-center hover:bg-secondary/40 transition-all duration-300 hover:scale-110 text-lg">📷</a>
                <a href="#" className="w-10 h-10 bg-secondary/20 rounded-full flex items-center justify-center hover:bg-secondary/40 transition-all duration-300 hover:scale-110 text-lg">💬</a>
              </div>
            </div>
          </div>
          <div className="border-t border-border pt-8 text-center text-sm text-muted-foreground">
            © {new Date().getFullYear()} فندق. تمامی حقوق محفوظ است.
          </div>
        </div>
      </footer>
    </div>
  );
}