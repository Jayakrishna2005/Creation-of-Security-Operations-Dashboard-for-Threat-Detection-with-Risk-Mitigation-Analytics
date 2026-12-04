import os
import pandas as pd
from datetime import datetime
from reportlab.lib.pagesizes import letter
from reportlab.lib import colors
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, Table, TableStyle, HRFlowable

def generate_pdf_report(
    summary_data: dict,
    threats_data: list,
    output_path: str,
    dataset_name: str = "synthetic_security_logs.csv"
) -> str:
    doc = SimpleDocTemplate(
        output_path,
        pagesize=letter,
        rightMargin=40,
        leftMargin=40,
        topMargin=40,
        bottomMargin=40
    )
    styles = getSampleStyleSheet()
    
    title_style = ParagraphStyle(
        'DocTitle',
        parent=styles['Heading1'],
        fontName='Helvetica-Bold',
        fontSize=20,
        textColor=colors.HexColor('#0f172a'),
        spaceAfter=6
    )
    subtitle_style = ParagraphStyle(
        'DocSub',
        parent=styles['Normal'],
        fontName='Helvetica',
        fontSize=10,
        textColor=colors.HexColor('#475569'),
        spaceAfter=14
    )
    heading2_style = ParagraphStyle(
        'Heading2',
        parent=styles['Heading2'],
        fontName='Helvetica-Bold',
        fontSize=12,
        textColor=colors.HexColor('#1e3a8a'),
        spaceBefore=10,
        spaceAfter=6
    )
    body_style = ParagraphStyle(
        'Body',
        parent=styles['Normal'],
        fontName='Helvetica',
        fontSize=9,
        textColor=colors.HexColor('#1e293b'),
        leading=12
    )

    story = []
    
    # Header Banner
    story.append(Paragraph("🛡️ CYBERGUARD AI — THREAT DETECTION & RISK MONITORING REPORT", title_style))
    story.append(Paragraph(f"<b>Platform:</b> CyberGuard AI Enterprise SOC Platform &bull; <b>Generated:</b> {datetime.utcnow().strftime('%Y-%m-%d %H:%M:%S UTC')} &bull; <b>Dataset:</b> {dataset_name}", subtitle_style))
    story.append(HRFlowable(width="100%", thickness=1.5, color=colors.HexColor('#2563eb'), spaceAfter=12))

    # Executive Summary Card
    story.append(Paragraph("1. EXECUTIVE SUMMARY & POSTURE HEALTH", heading2_style))
    summary_text = (
        f"During this security analysis cycle, CyberGuard AI ingested and analyzed <b>{summary_data.get('total_events', 0):,}</b> total security events. "
        f"The AI analytics engine flagged <b>{summary_data.get('detected_anomalies', 0)}</b> statistical anomalies using Isolation Forest and confirmed "
        f"<b>{summary_data.get('critical_threats', 0)}</b> critical-tier security threats. Overall Enterprise Security Posture is assessed at "
        f"<b>{summary_data.get('posture_health_score', 74.0)}/100 (Grade {summary_data.get('posture_grade', 'B')})</b>."
    )
    story.append(Paragraph(summary_text, body_style))
    story.append(Spacer(1, 10))

    # Key Metrics Table
    kpi_data = [
        ['Metric Description', 'Value', 'Assessment'],
        ['Total Processed Telemetry Records', f"{summary_data.get('total_events', 0):,}", 'Ingested & Normalized'],
        ['Machine Learning Anomaly Detections', str(summary_data.get('detected_anomalies', 0)), 'Isolation Forest (+3.2σ)'],
        ['Critical Threats Requiring Response', str(summary_data.get('critical_threats', 0)), 'Immediate Action Req.'],
        ['Active Correlated Incidents', str(summary_data.get('active_incidents', 0)), 'Under Investigation'],
        ['Vulnerabilities Associated (CVE)', str(summary_data.get('vulnerabilities_count', 0)), 'CVE-2024-3400 (CVSS 10)'],
        ['Overall Security Posture Score', f"{summary_data.get('posture_health_score', 74.0)} / 100", f"Grade {summary_data.get('posture_grade', 'B')} (Controlled Resilience)"]
    ]
    t = Table(kpi_data, colWidths=[240, 110, 180])
    t.setStyle(TableStyle([
        ('BACKGROUND', (0,0), (-1,0), colors.HexColor('#0f172a')),
        ('TEXTCOLOR', (0,0), (-1,0), colors.white),
        ('FONTNAME', (0,0), (-1,0), 'Helvetica-Bold'),
        ('FONTSIZE', (0,0), (-1,0), 9),
        ('BOTTOMPADDING', (0,0), (-1,0), 6),
        ('GRID', (0,0), (-1,-1), 0.5, colors.HexColor('#cbd5e1')),
        ('FONTNAME', (0,1), (-1,-1), 'Helvetica'),
        ('FONTSIZE', (0,1), (-1,-1), 8.5),
        ('ROWBACKGROUNDS', (0,1), (-1,-1), [colors.HexColor('#f8fafc'), colors.white]),
        ('ALIGN', (1,0), (1,-1), 'CENTER')
    ]))
    story.append(t)
    story.append(Spacer(1, 14))

    # Critical Threat Findings
    story.append(Paragraph("2. TOP CRITICAL THREAT DETECTIONS & FORENSIC FINDINGS", heading2_style))
    
    threat_headers = ['Event ID', 'Source IP', 'Target Host', 'Threat Category', 'Severity', 'Risk']
    threat_rows = [threat_headers]
    for th in threats_data[:12]:
        threat_rows.append([
            th.get('event_id', 'EVT-0'),
            th.get('source_ip', 'N/A'),
            th.get('destination_ip', '192.168.1.50'),
            th.get('threat_category', 'Malware Indicator')[:22],
            th.get('severity', 'critical').upper(),
            f"{th.get('risk_score', 85.0)}"
        ])
    
    t_threats = Table(threat_rows, colWidths=[75, 95, 95, 145, 65, 55])
    t_threats.setStyle(TableStyle([
        ('BACKGROUND', (0,0), (-1,0), colors.HexColor('#1e3a8a')),
        ('TEXTCOLOR', (0,0), (-1,0), colors.white),
        ('FONTNAME', (0,0), (-1,0), 'Helvetica-Bold'),
        ('FONTSIZE', (0,0), (-1,0), 8.5),
        ('GRID', (0,0), (-1,-1), 0.5, colors.HexColor('#cbd5e1')),
        ('FONTNAME', (0,1), (-1,-1), 'Helvetica'),
        ('FONTSIZE', (0,1), (-1,-1), 8),
        ('ALIGN', (0,0), (-1,-1), 'LEFT'),
        ('ALIGN', (4,0), (-1,-1), 'CENTER'),
        ('ROWBACKGROUNDS', (0,1), (-1,-1), [colors.white, colors.HexColor('#f1f5f9')])
    ]))
    story.append(t_threats)
    story.append(Spacer(1, 14))

    # Defensive Recommendations
    story.append(Paragraph("3. ACTIONABLE DEFENSIVE RECOMMENDATIONS", heading2_style))
    recs = [
        "&bull; <b>Isolate Host 192.168.1.50:</b> Sever network interface on compromised Finance Server to halt LockBit 3.0 lateral movement.",
        "&bull; <b>Apply PAN-OS Hotfix:</b> Patch CVE-2024-3400 command injection vulnerability on perimeter firewall gateway.",
        "&bull; <b>Enforce MFA on Domain Admins:</b> Purge active Kerberos TGT tickets and enforce hardware token authentication across Tier-0 assets.",
        "&bull; <b>Null-Route C2 Destinations:</b> Block outbound IP 185.56.80.14 across all border egress routers."
    ]
    for r in recs:
        story.append(Paragraph(r, body_style))
        story.append(Spacer(1, 3))
        
    doc.build(story)
    return output_path

def generate_csv_report(events_data: list, output_path: str) -> str:
    df = pd.DataFrame(events_data)
    df.to_csv(output_path, index=False, encoding='utf-8')
    return output_path
