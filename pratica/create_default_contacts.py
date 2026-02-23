import frappe

def create_default_contact_details():
    roles = ["Owner", "Purchase Manager", "Store Manager", "Store Executive"]
    
    for role in roles:
        if not frappe.db.exists("Customer Contact Details", role):
            doc = frappe.get_doc({
                "doctype": "Customer Contact Details",
                "contact_details": role
            })
            doc.insert()
    
    frappe.db.commit()
    print("Default contact details created!")

if __name__ == "__main__":
    frappe.connect()
    create_default_contact_details()
