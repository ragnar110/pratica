import frappe

def execute():
	frappe.get_doc({
		"doctype": "Custom Field",
		"dt": "Customer",
		"label": "Approval Section",
		"fieldname": "approval_section",
		"fieldtype": "Table",
		"options": "Customer Approval",
		"insert_after": "represents_company"
	}).insert(ignore_if_duplicate=True)
	
	frappe.db.commit()
	print("Custom field added successfully")

if __name__ == "__main__":
	execute()
