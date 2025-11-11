"use client"

import { Button } from "@/components/ui/button"
import { Download, FileText } from "lucide-react"

export default function CompanyFiles() {
  const files = [
  {
  title: "Corporate Governance Manual",
  description: "Manual outlining the company's corporate governance policies, principles, and structure.",
  format: "docs",
  size: "126 KB",
  url: "/Corporate Governance Manual (1).doc"
},
 {
  title: "Corporate Governance Score Card",
  description: "Assessment tool reflecting the company's adherence to corporate governance standards and best practices.",
  format: "EXCEL",
  size: "88.5 KB",
  url: "/Score_card (1).xlsx"
},
{
  title: "2024 Corporate Governance",
  description: "Report detailing the company's corporate governance practices, compliance updates, and governance initiatives for 2024.",
  format: "PDF",
  size: "3.72 KB",
  date: "2024",
  url: "/2024 Corporate Governance Report.pdf"
},
{
  title: "2023 Corporate Governance",
  description: "Report detailing the company's corporate governance practices, compliance updates, and governance initiatives for 2024.",
  format: "PDF",
  size: "3.72 MB",
  date: "2023",
  url: "/2023 corporate governance report revised rdj.pdf"
},
{
  title: "AML and CTF Compliance Questionnaire",
  description: "Questionnaire assessing the organization's adherence to Anti-Money Laundering (AML) and Counter-Terrorism Financing (CTF) regulatory requirements.",
  format: "PDF",
  size: "3.46 MB",
  url: "/AML-AND-CTF-COMPLIANCE-QUESTIONNAIRE.pdf"
},
       {
      title: "2022 ISAC Corporate Governance References",
      description: "Corporate governance framework and guidelines",
      format: "PDF",
      size: "1.03 MB",
      date: "2022",
      url: "/2022-corporate-governance-amended.pdf"
    },
       {
      title: "Annual Report",
      description: "2022 ISAC Corporate Governance References",
      format: "PDF",
      size: "436 kB",
      date: "2022",
      url: "/2022-corporate-governance-amended.pdf"
    },
    {
      title: "2022 Sustainability Report",
      description: "Annual sustainability and ESG performance report",
      format: "PDF",
      size: "279 KB",
      date: "2022",
      url: "/ISAC-sustainability-report-2022-(1).pdf"
    },
    {
      title: "Other Supporting Documents to the ACGR responses",
      description: "Additional corporate governance compliance materials",
      format: "PDF",
      size: "436 KB",
      date: "2022",
      url: "/2022-ANNUAL-REPORT-OF-INTRASTRATA.pdf"
    },
    {
      title: "Latest Approved Annual Statement",
      description: "SYNOPSIS OF THE ANNUAL STATEMENT",
      format: "PDF",
      size: "511 KB",
      url: "/Latest-Approved-Annual-Statement.pdf"
    },
    {
      title: "Articles of Incorporation or Association",
      description: "Articles & Certificate of Increase",
      format: "PDF",
      size: "1.98 MB",
      url: "/Articles-Certificate.pdf"
    },
    {
      title: "Corporate Documents",
      description: "2022 Government Information Sheet",
      format: "PDF",
      size: "6.11 MB",
      date: "2022",
      url: "/GIS-2022.pdf"
    },
    {
      title: "Policy on Related Party Transaction",
      description: "2022 Policy on Related Party of ISAC",
      format: "PDF",
      size: "146 KB",
      url: "/Policy-on-Related-Party-transacton-of-ISAC.pdf"
    },
     {
      title: "CORPORATE GOVERNANCE MANUAL",
      description: "Manual outlining the company's corporate governance policies, principles, and structure.",
      format: "PDF",
      size: "146 KB",
      url: "/Corporate-Governance-Manual.pdf"
    },
  
    {
      title: "2022 ISAC Disclose Policy",
      description: "Corporate disclosure and transparency policy",
      format: "PDF",
      size: "238 KB",
      date: "2022",
      url: "/ISAC-DISCLOSURE-E-POLICY.pdf"
    },
  ]

  const handleDownload = (url: string, title: string) => {
    const link = document.createElement('a')
    link.href = url
    link.download = title
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  return (
    <main className="min-h-screen bg-stone-50">
      <section className="bg-gradient-to-r from-black via-slate-900 to-amber-900 text-white py-20 md:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-4">Company Files</h1>
          <p className="text-xl text-amber-200/80">Corporate governance and compliance documents</p>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-lg shadow-lg overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="bg-gradient-to-r from-slate-900 to-slate-800">
                    <th className="px-6 py-4 text-left text-sm font-semibold text-white">Document Name</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-white hidden md:table-cell">Description</th>
                    <th className="px-6 py-4 text-center text-sm font-semibold text-white hidden sm:table-cell">Format</th>
                    <th className="px-6 py-4 text-center text-sm font-semibold text-white hidden lg:table-cell">Size</th>
                    <th className="px-6 py-4 text-center text-sm font-semibold text-white">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {files.map((file, index) => (
                    <tr 
                      key={index}
                      className="hover:bg-amber-50 transition-colors"
                    >
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="flex-shrink-0 p-2 bg-amber-100 rounded">
                            <FileText className="h-5 w-5 text-amber-600" />
                          </div>
                          <div>
                            <div className="font-semibold text-slate-900 text-sm">
                              {file.title}
                            </div>
                            <div className="text-xs text-slate-500 md:hidden mt-1">
                              {file.description}
                            </div>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-sm text-slate-600 hidden md:table-cell max-w-xs">
                        {file.description}
                      </td>
                      <td className="px-6 py-4 text-center hidden sm:table-cell">
                        <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-amber-100 text-amber-800">
                          {file.format}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-center text-sm text-slate-600 hidden lg:table-cell">
                        {file.size}
                      </td>
                      <td className="px-6 py-4 text-center">
                        <Button
                          onClick={() => handleDownload(file.url, file.title)}
                          className="bg-amber-500 hover:bg-amber-600 text-slate-950 font-semibold"
                          size="sm"
                        >
                          <Download className="h-4 w-4 sm:mr-2" />
                          <span className="hidden sm:inline">Download</span>
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}