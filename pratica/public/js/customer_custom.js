frappe.ui.form.on('Customer', {
	onload: function(frm) {
		if (frm.is_new() && !frm.doc.approval_section.length) {
			frappe.call({
				method: 'frappe.client.get',
				args: {
					doctype: 'User',
					name: frappe.session.user
				},
				callback: function(r) {
					if (r.message) {
						let row = frm.add_child('approval_section');
						row.created_person_name = r.message.full_name || frappe.session.user;
						row.created_person_designation = r.message.designation || '';
						frm.refresh_field('approval_section');
					}
				}
			});
		}
	}
});
