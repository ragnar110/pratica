import frappe

def before_save(doc, method=None):
	# Auto-fill contact_details in custom_table
	if hasattr(doc, 'custom_table'):
		default_roles = ["Owner", "Purchase Manager", "Store Manager", "Store Executive"]
		existing_roles = [row.contact_details for row in doc.custom_table if row.contact_details]
		
		for role in default_roles:
			if role not in existing_roles:
				doc.append('custom_table', {'contact_details': role})
	
	# Remove empty rows
	to_remove = []
	for i, row in enumerate(doc.approval_section):
		if not row.activity:
			to_remove.append(i)
	
	for i in reversed(to_remove):
		doc.approval_section.pop(i)
	
	# Check existing rows
	created_by_row = None
	approved_by_row = None
	
	for row in doc.approval_section:
		if row.activity == 'Created By':
			created_by_row = row
		if row.activity == 'Approved By':
			approved_by_row = row
	
	# Add Created By if missing
	if not created_by_row:
		created_by_row = doc.append('approval_section', {})
		created_by_row.activity = 'Created By'
	
	# Fill Created By name
	if not created_by_row.name1:
		created_by_row.name1 = frappe.get_value('User', doc.owner, 'full_name') or doc.owner
	
	# Add Approved By if missing
	if not approved_by_row:
		approved_by_row = doc.append('approval_section', {})
		approved_by_row.activity = 'Approved By'
	
	# Fill Approved By name when approved
	if hasattr(doc, 'workflow_state') and doc.workflow_state == 'Approved':
		if not approved_by_row.name1:
			approved_by_row.name1 = frappe.get_value('User', frappe.session.user, 'full_name') or frappe.session.user
