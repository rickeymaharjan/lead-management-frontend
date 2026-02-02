import React from "react"
import TutorialTooltip from "@/components/TutorialTooltip"
import {
  Settings,
  Upload,
  User,
  Search,
  Download,
  HelpCircle,
  FileText,
  Zap,
} from "lucide-react"

export default function TutorialTooltipDemo() {
  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-5xl mx-auto space-y-16">
        {/* Header */}
        <div className="space-y-2">
          <h1 className="text-3xl font-semibold text-gray-900">
            Tutorial Tooltip Component
          </h1>
          <p className="text-gray-600">
            Clean, simple tooltips with three useful variants
          </p>
        </div>

        {/* Simple Variant */}
        <div className="space-y-6">
          <div>
            <h2 className="text-xl font-medium text-gray-900 mb-1">
              Simple Variant
            </h2>
            <p className="text-sm text-gray-600">
              Quick hints and short descriptions
            </p>
          </div>

          <div className="bg-white rounded-lg border border-gray-200 p-8">
            <div className="flex flex-wrap gap-4">
              <TutorialTooltip
                content="Search across all your documents, files, and messages instantly."
                title="Quick Search"
                side="bottom"
              >
                <button className="px-4 py-2 bg-gray-900 text-white rounded-md hover:bg-gray-800 transition-colors text-sm font-medium">
                  <Search className="w-4 h-4 inline mr-2" />
                  Search
                </button>
              </TutorialTooltip>

              <TutorialTooltip content="Upload files up to 100MB. Supports images, documents, and videos.">
                <button className="px-4 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 transition-colors text-sm font-medium">
                  <Upload className="w-4 h-4 inline mr-2" />
                  Upload
                </button>
              </TutorialTooltip>

              <TutorialTooltip
                content="Manage your account settings and preferences"
                side="right"
              >
                <button className="p-2 hover:bg-gray-100 rounded-md transition-colors">
                  <Settings className="w-5 h-5 text-gray-600" />
                </button>
              </TutorialTooltip>
            </div>

            <div className="mt-8 pt-6 border-t border-gray-200">
              <h3 className="text-sm font-medium text-gray-700 mb-3">
                Code Example
              </h3>
              <pre className="bg-gray-900 rounded-lg p-4 overflow-x-auto text-xs text-gray-100">
                {`<TutorialTooltip
  content="Your message here"
  title="Optional title"
>
  <button>Hover me</button>
</TutorialTooltip>`}
              </pre>
            </div>
          </div>
        </div>

        {/* Steps Variant */}
        <div className="space-y-6">
          <div>
            <h2 className="text-xl font-medium text-gray-900 mb-1">
              Steps Variant
            </h2>
            <p className="text-sm text-gray-600">
              Step-by-step instructions and tutorials
            </p>
          </div>

          <div className="bg-white rounded-lg border border-gray-200 p-8">
            <div className="flex flex-wrap gap-4">
              <TutorialTooltip
                variant="steps"
                title="Export Your Data"
                description="Download all your data in a structured format"
                steps={[
                  "Select the data range you want to export",
                  "Choose your preferred format (CSV, JSON, or PDF)",
                  "Click export and wait for processing",
                  "Download will start automatically",
                ]}
                side="bottom"
              >
                <button className="px-4 py-2 bg-gray-900 text-white rounded-md hover:bg-gray-800 transition-colors text-sm font-medium">
                  <Download className="w-4 h-4 inline mr-2" />
                  Export Data
                </button>
              </TutorialTooltip>

              <TutorialTooltip
                variant="steps"
                title="Create Your First Project"
                steps={[
                  'Click the "New Project" button',
                  "Enter a project name and description",
                  "Choose your project visibility settings",
                  'Click "Create" to finish',
                ]}
                side="bottom"
              >
                <button className="px-4 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 transition-colors text-sm font-medium">
                  <FileText className="w-4 h-4 inline mr-2" />
                  New Project
                </button>
              </TutorialTooltip>

              <TutorialTooltip
                variant="steps"
                title="Quick Start Guide"
                description="Get up and running in minutes"
                steps={[
                  "Complete your profile setup",
                  "Connect your integrations",
                  "Import your existing data",
                  "Invite your team members",
                ]}
                side="right"
              >
                <button className="p-2 hover:bg-gray-100 rounded-md transition-colors">
                  <Zap className="w-5 h-5 text-gray-600" />
                </button>
              </TutorialTooltip>
            </div>

            <div className="mt-8 pt-6 border-t border-gray-200">
              <h3 className="text-sm font-medium text-gray-700 mb-3">
                Code Example
              </h3>
              <pre className="bg-gray-900 rounded-lg p-4 overflow-x-auto text-xs text-gray-100">
                {`<TutorialTooltip
  variant="steps"
  title="How to Export"
  description="Optional description"
  steps={[
    'First step here',
    'Second step here',
    'Third step here'
  ]}
>
  <button>Export</button>
</TutorialTooltip>`}
              </pre>
            </div>
          </div>
        </div>

        {/* Detailed Variant */}
        <div className="space-y-6">
          <div>
            <h2 className="text-xl font-medium text-gray-900 mb-1">
              Detailed Variant
            </h2>
            <p className="text-sm text-gray-600">
              In-depth explanations with optional notes
            </p>
          </div>

          <div className="bg-white rounded-lg border border-gray-200 p-8">
            <div className="flex flex-wrap gap-4">
              <TutorialTooltip
                variant="detailed"
                title="Advanced Search"
                description="Our advanced search supports multiple operators and filters. Use quotes for exact matches, minus signs to exclude terms, and combine multiple filters for precise results."
                note="You can save your search queries for quick access later"
                side="bottom"
              >
                <button className="px-4 py-2 bg-gray-900 text-white rounded-md hover:bg-gray-800 transition-colors text-sm font-medium">
                  <Search className="w-4 h-4 inline mr-2" />
                  Advanced Search
                </button>
              </TutorialTooltip>

              <TutorialTooltip
                variant="detailed"
                title="User Permissions"
                description="Control what each team member can access and modify. Admins have full control, editors can modify content, and viewers have read-only access. You can customize permissions for individual projects."
                side="bottom"
              >
                <button className="px-4 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 transition-colors text-sm font-medium">
                  <User className="w-4 h-4 inline mr-2" />
                  Manage Users
                </button>
              </TutorialTooltip>

              <TutorialTooltip
                variant="detailed"
                title="Storage Limits"
                description="Your current plan includes 100GB of storage space. Uploaded files are automatically compressed and optimized. When you approach your limit, we'll notify you to upgrade or clean up unused files."
                note="Deleted files are kept for 30 days before permanent removal"
                side="right"
              >
                <button className="p-2 hover:bg-gray-100 rounded-md transition-colors">
                  <HelpCircle className="w-5 h-5 text-gray-600" />
                </button>
              </TutorialTooltip>
            </div>

            <div className="mt-8 pt-6 border-t border-gray-200">
              <h3 className="text-sm font-medium text-gray-700 mb-3">
                Code Example
              </h3>
              <pre className="bg-gray-900 rounded-lg p-4 overflow-x-auto text-xs text-gray-100">
                {`<TutorialTooltip
  variant="detailed"
  title="Feature Name"
  description="Comprehensive explanation of the feature..."
  note="Optional helpful note or tip"
>
  <button>Learn More</button>
</TutorialTooltip>`}
              </pre>
            </div>
          </div>
        </div>

        {/* Real-world Example */}
        <div className="space-y-6">
          <div>
            <h2 className="text-xl font-medium text-gray-900 mb-1">
              Real-World Usage
            </h2>
            <p className="text-sm text-gray-600">Combined example in a form</p>
          </div>

          <div className="bg-white rounded-lg border border-gray-200 p-8">
            <div className="max-w-md space-y-5">
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <label className="text-sm font-medium text-gray-900">
                    Project Name
                  </label>
                  <TutorialTooltip
                    content="Choose a unique, descriptive name for your project"
                    side="right"
                  >
                    <HelpCircle className="w-4 h-4 text-gray-400 cursor-help" />
                  </TutorialTooltip>
                </div>
                <input
                  type="text"
                  placeholder="My Awesome Project"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-gray-900 text-sm"
                />
              </div>

              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <label className="text-sm font-medium text-gray-900">
                    Privacy
                  </label>
                  <TutorialTooltip
                    variant="detailed"
                    title="Project Privacy"
                    description="Public projects are visible to everyone and can be found in search. Private projects are only accessible to you and invited collaborators."
                    note="You can change this setting anytime"
                    side="right"
                  >
                    <HelpCircle className="w-4 h-4 text-gray-400 cursor-help" />
                  </TutorialTooltip>
                </div>
                <select className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-gray-900 text-sm">
                  <option>Public</option>
                  <option>Private</option>
                </select>
              </div>

              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <label className="text-sm font-medium text-gray-900">
                    Template
                  </label>
                  <TutorialTooltip
                    variant="steps"
                    title="Using Templates"
                    description="Start with a pre-configured setup"
                    steps={[
                      "Browse available templates below",
                      "Select one that matches your needs",
                      "Customize it after creation",
                      "Save as your own template later",
                    ]}
                    side="right"
                  >
                    <HelpCircle className="w-4 h-4 text-gray-400 cursor-help" />
                  </TutorialTooltip>
                </div>
                <select className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-gray-900 text-sm">
                  <option>Blank Project</option>
                  <option>Marketing Campaign</option>
                  <option>Product Launch</option>
                  <option>Documentation</option>
                </select>
              </div>
            </div>
          </div>
        </div>

        {/* Props Reference */}
        <div className="bg-white rounded-lg border border-gray-200 p-8">
          <h2 className="text-xl font-medium text-gray-900 mb-6">
            Props Reference
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-3 px-4 font-medium text-gray-900">
                    Variant
                  </th>
                  <th className="text-left py-3 px-4 font-medium text-gray-900">
                    Required Props
                  </th>
                  <th className="text-left py-3 px-4 font-medium text-gray-900">
                    Optional Props
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                <tr>
                  <td className="py-3 px-4 font-mono text-xs">simple</td>
                  <td className="py-3 px-4 text-gray-600">content</td>
                  <td className="py-3 px-4 text-gray-600">
                    title, side, delay
                  </td>
                </tr>
                <tr>
                  <td className="py-3 px-4 font-mono text-xs">steps</td>
                  <td className="py-3 px-4 text-gray-600">title, steps</td>
                  <td className="py-3 px-4 text-gray-600">
                    description, side, delay
                  </td>
                </tr>
                <tr>
                  <td className="py-3 px-4 font-mono text-xs">detailed</td>
                  <td className="py-3 px-4 text-gray-600">
                    title, description
                  </td>
                  <td className="py-3 px-4 text-gray-600">note, side, delay</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  )
}
