import frappe
from frappe.model.document import Document

class AnnualTODTable(Document):
	pass

@frappe.whitelist()
def get_cd_options(if_yes_annual_tod):
	if if_yes_annual_tod == 'Annual':
		return ['1%', '2%']
	elif if_yes_annual_tod == 'Quarterly':
		return ['1%', '2%', '3%']
	elif if_yes_annual_tod == 'Monthly':
		return ['1%', '2%', '3%', '4%', '5%', '6%', '7%', '8%', '9%', '10%']
	return []
