import frappe

frappe.connect()

# Create Customer Approval DocType
doc = frappe.get_doc({
    "doctype": "DocType",
    "name": "Customer Approval",
    "module": "Pratica",
    "istable": 1,
    "editable_grid": 1,
    "fields": [
        {"fieldname": "created_person_name", "fieldtype": "Data", "label": "Created Person Name", "in_list_view": 1},
        {"fieldname": "created_person_designation", "fieldtype": "Data", "label": "Created Person Designation", "in_list_view": 1},
        {"fieldname": "approved_person_name", "fieldtype": "Data", "label": "Approved Person Name", "in_list_view": 1},
        {"fieldname": "approved_person_designation", "fieldtype": "Data", "label": "Approved Person Designation", "in_list_view": 1}
    ]
})
doc.insert(ignore_if_duplicate=True)

# Add Custom Field
cf = frappe.get_doc({
    "doctype": "Custom Field",
    "dt": "Customer",
    "label": "Approval Section",
    "fieldname": "approval_section",
    "fieldtype": "Table",
    "options": "Customer Approval",
    "insert_after": "image"
})
cf.insert(ignore_if_duplicate=True)

frappe.db.commit()
print("Done!")
