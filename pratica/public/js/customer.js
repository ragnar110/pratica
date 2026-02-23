frappe.ui.form.on('Customer', {
	refresh: function(frm) {
		let activity_section = $('.form-footer');
		
		if (activity_section.length && !activity_section.find('.activity-toggle-btn').length) {
			let toggle_btn = $('<button class="activity-toggle-btn btn btn-sm btn-default" style="margin-bottom: 10px;">Show Activity</button>');
			
			activity_section.prepend(toggle_btn);
			
			let timeline = activity_section.find('.comment-box, .timeline-content, .new-btn, .timeline-items');
			timeline.hide();
			
			toggle_btn.on('click', function() {
				if (timeline.is(':visible')) {
					timeline.hide();
					toggle_btn.text('Show Activity');
				} else {
					timeline.show();
					toggle_btn.text('Hide Activity');
				}
			});
		}
		
		$('.timeline-item:contains("Delivery Status Notification")').hide();
		$('.timeline-item:contains("Mail Delivery Subsystem")').hide();
	}
});

frappe.ui.form.on('Annual TOD Table', {
	if_yes_annual_tod: function(frm, cdt, cdn) {
		let row = locals[cdt][cdn];
		frappe.model.set_value(cdt, cdn, 'cd', '');
		
		let annual_value = 0;
		if (frm.doc.custom_if_yes_annual_tod) {
			frm.doc.custom_if_yes_annual_tod.forEach(function(d) {
				if (d.if_yes_annual_tod === "Annual" && d.target_value) {
					annual_value = flt(d.target_value);
				}
			});
		}
		
		if (annual_value > 0) {
			if (row.if_yes_annual_tod === "Quarterly") {
				frappe.model.set_value(cdt, cdn, 'target_value', annual_value / 4);
			} else if (row.if_yes_annual_tod === "Monthly") {
				frappe.model.set_value(cdt, cdn, 'target_value', annual_value / 12);
			}
		}
		
		setTimeout(() => {
			let grid_row = frm.fields_dict.custom_if_yes_annual_tod.grid.grid_rows_by_docname[cdn];
			if (grid_row) {
				let cd_field = grid_row.get_field('cd');
				if (cd_field) {
					let options = '';
					
					if (row.if_yes_annual_tod === 'Annual') {
						options = '\n1%\n2%';
					} else if (row.if_yes_annual_tod === 'Quarterly') {
						options = '\n1%\n2%\n3%';
					} else if (row.if_yes_annual_tod === 'Monthly') {
						options = '\n1%\n2%\n3%\n4%\n5%\n6%\n7%\n8%\n9%\n10%';
					}
					
					cd_field.df.options = options;
					cd_field.refresh();
				}
			}
		}, 100);
	}
});
