import {
  MapPin,
  ShieldCheck,
  Camera,
  ClipboardList,
  ArrowRight,
  Menu,
  Construction,
  Trash2,
  Droplets,
  Users,
  CheckCircle
} from 'lucide-react';

function App() {
  const categories = [
    {
      title: 'Road & Potholes',
      description: 'Report damaged roads, potholes and unsafe streets.',
      icon: Construction,
      color: 'bg-orange-100 text-orange-600'
    },
    {
      title: 'Garbage & Waste',
      description: 'Report overflowing bins and uncollected garbage.',
      icon: Trash2,
      color: 'bg-green-100 text-green-600'
    },
    {
      title: 'Water Problems',
      description: 'Report water leakage and drainage problems.',
      icon: Droplets,
      color: 'bg-blue-100 text-blue-600'
    }
  ];

  const steps = [
    {
      number: '01',
      title: 'Report an Issue',
      description: 'Choose a category, describe the problem and upload a photo.'
    },
    {
      number: '02',
      title: 'Track Progress',
      description: 'Follow your complaint and check its current status.'
    },
    {
      number: '03',
      title: 'Improve Your City',
      description: 'Stay informed as reported problems get resolved.'
    }
  ];

  return (
    <div className="min-h-screen bg-white">

      {/* Navigation */}
      <nav className="sticky top-0 z-50 border-b bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">

          <a href="#" className="flex items-center gap-2">
            <div className="rounded-xl bg-blue-600 p-2 text-white">
              <MapPin size={25} />
            </div>
            <span className="text-2xl font-bold text-slate-900">
              Civic<span className="text-blue-600">Fix</span>
            </span>
          </a>

          <div className="hidden items-center gap-8 md:flex">
            <a href="#home" className="text-sm font-medium hover:text-blue-600">
              Home
            </a>
            <a href="#categories" className="text-sm font-medium hover:text-blue-600">
              Categories
            </a>
            <a href="#how-it-works" className="text-sm font-medium hover:text-blue-600">
              How It Works
            </a>
          </div>

          <div className="hidden gap-3 md:flex">
            <a
              href="#how-it-works"
              className="rounded-lg border border-slate-300 px-5 py-2.5 font-semibold hover:bg-slate-50"
            >
              Sign In
            </a>
            <a
              href="#categories"
              className="rounded-lg bg-blue-600 px-5 py-2.5 font-semibold text-white hover:bg-blue-700"
            >
              Report Issue
            </a>
          </div>

          <a href="#categories" className="rounded-lg p-2 md:hidden">
            <Menu size={26} />
          </a>

        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="bg-slate-50">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-20 md:grid-cols-2 md:py-28">

          <div>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-700">
              <ShieldCheck size={17} />
              Building Better Communities
            </div>

            <h1 className="text-4xl font-extrabold leading-tight text-slate-900 md:text-6xl">
              Report. Track.
              <span className="block text-blue-600">
                Improve Your City.
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-lg leading-8 text-slate-600">
              CivicFix makes it easier for citizens to report public
              problems, track complaints and contribute to cleaner,
              safer and better communities.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href="#categories"
                className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-4 font-bold text-white shadow-lg hover:bg-blue-700"
              >
                Report a Problem
                <ArrowRight size={19} />
              </a>

              <a
                href="#how-it-works"
                className="rounded-xl border border-slate-300 bg-white px-6 py-4 font-bold text-slate-700 hover:bg-slate-100"
              >
                Learn More
              </a>
            </div>

            <div className="mt-10 flex flex-wrap gap-6 text-sm text-slate-600">
              <span className="flex items-center gap-2">
                <CheckCircle className="text-green-600" size={18} />
                Easy Reporting
              </span>
              <span className="flex items-center gap-2">
                <CheckCircle className="text-green-600" size={18} />
                Complaint Tracking
              </span>
            </div>
          </div>

          <div className="relative">
            <div className="rounded-3xl bg-blue-600 p-8 text-white shadow-2xl md:p-12">
              <div className="mb-8 flex items-center justify-between">
                <div>
                  <p className="text-sm text-blue-100">
                    Your City, Your Voice
                  </p>
                  <h2 className="mt-2 text-3xl font-bold">
                    Make a Difference
                  </h2>
                </div>
                <MapPin size={55} />
              </div>

              <div className="space-y-4">
                <div className="rounded-xl bg-white/15 p-5">
                  <Camera className="mb-3" size={28} />
                  <h3 className="font-bold">Capture the Problem</h3>
                  <p className="mt-1 text-sm text-blue-100">
                    Upload a photo of the public issue.
                  </p>
                </div>

                <div className="rounded-xl bg-white/15 p-5">
                  <ClipboardList className="mb-3" size={28} />
                  <h3 className="font-bold">Track Your Complaint</h3>
                  <p className="mt-1 text-sm text-blue-100">
                    Stay updated on complaint progress.
                  </p>
                </div>
              </div>
            </div>

            <div className="absolute -bottom-5 -left-4 rounded-xl bg-white p-4 shadow-xl">
              <div className="flex items-center gap-3">
                <div className="rounded-full bg-green-100 p-2 text-green-600">
                  <CheckCircle size={23} />
                </div>
                <div>
                  <p className="font-bold text-slate-900">
                    Better Communities
                  </p>
                  <p className="text-xs text-slate-500">
                    Starts with your report
                  </p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* Categories */}
      <section id="categories" className="px-5 py-20">
        <div className="mx-auto max-w-7xl">

          <div className="mb-12 text-center">
            <p className="font-bold uppercase tracking-wider text-blue-600">
              Report Public Problems
            </p>
            <h2 className="mt-3 text-3xl font-extrabold text-slate-900 md:text-4xl">
              What Would You Like to Report?
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-slate-600">
              Select a category to identify the type of public problem
              you want to report.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {categories.map((category) => {
              const Icon = category.icon;

              return (
                <div
                  key={category.title}
                  className="rounded-2xl border border-slate-200 p-8 transition hover:-translate-y-1 hover:shadow-xl"
                >
                  <div className={`mb-6 inline-flex rounded-xl p-4 ${category.color}`}>
                    <Icon size={32} />
                  </div>

                  <h3 className="text-xl font-bold text-slate-900">
                    {category.title}
                  </h3>

                  <p className="mt-3 leading-7 text-slate-600">
                    {category.description}
                  </p>

                  <a
                    href="#how-it-works"
                    className="mt-6 inline-flex items-center gap-2 font-bold text-blue-600"
                  >
                    Learn More <ArrowRight size={17} />
                  </a>
                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="bg-slate-50 px-5 py-20">
        <div className="mx-auto max-w-7xl">

          <div className="mb-12 text-center">
            <p className="font-bold uppercase tracking-wider text-blue-600">
              Simple Process
            </p>
            <h2 className="mt-3 text-3xl font-extrabold text-slate-900 md:text-4xl">
              How CivicFix Works
            </h2>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            {steps.map((step) => (
              <div key={step.number} className="rounded-2xl bg-white p-8 shadow-sm">
                <p className="text-4xl font-extrabold text-blue-200">
                  {step.number}
                </p>
                <h3 className="mt-5 text-xl font-bold text-slate-900">
                  {step.title}
                </h3>
                <p className="mt-3 leading-7 text-slate-600">
                  {step.description}
                </p>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* Community Section */}
      <section className="px-5 py-20">
        <div className="mx-auto max-w-5xl rounded-3xl bg-slate-900 px-8 py-14 text-center text-white">
          <Users className="mx-auto mb-5 text-blue-400" size={45} />

          <h2 className="text-3xl font-extrabold md:text-4xl">
            Your Voice Can Improve Your City
          </h2>

          <p className="mx-auto mt-5 max-w-2xl leading-7 text-slate-300">
            Every reported problem is an opportunity to make
            our communities cleaner, safer and better.
          </p>

          <a
            href="#categories"
            className="mt-8 inline-flex items-center gap-2 rounded-xl bg-blue-600 px-7 py-4 font-bold text-white hover:bg-blue-700"
          >
            Get Started <ArrowRight size={19} />
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t bg-white px-5 py-8">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 md:flex-row">
          <p className="text-xl font-extrabold text-slate-900">
            Civic<span className="text-blue-600">Fix</span>
          </p>

          <p className="text-center text-sm text-slate-500">
            © {new Date().getFullYear()} CivicFix. Building better communities together.
          </p>
        </div>
      </footer>

    </div>
  );
}

export default App;
