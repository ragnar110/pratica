import frappe
from frappe.email.queue import flush

def send_queued_emails(doc, method=None):
	flush()

def send_workflow_emails(doc, method=None):
	frappe.enqueue(
		method=flush,
		queue='short',
		is_async=True
	)
