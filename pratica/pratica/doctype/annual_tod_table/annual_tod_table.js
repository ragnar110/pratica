frappe.ui.form.on('Annual TOD Table', {
	if_yes_annual_tod: function(frm, cdt, cdn) {
		let row = locals[cdt][cdn];
		
		// Clear CD value
		frappe.model.set_value(cdt, cdn, 'cd', '');
		
		// Toggle CD field visibility
		frm.fields_dict.custom_if_yes_annual_tod.grid.toggle_display(
			"cd",
			row.if_yes_annual_tod === "Monthly"
		);
		
		// Calculate target value based on Annual
		let annual_value = 0;
		frm.doc.custom_if_yes_annual_tod.forEach(function(d) {
			if (d.if_yes_annual_tod === "Annual" && d.target_value) {
				annual_value = flt(d.target_value);
			}
		});
		
		if (annual_value > 0) {
			if (row.if_yes_annual_tod === "Quarterly") {
				row.target_value = annual_value / 4;
			} else if (row.if_yes_annual_tod === "Monthly") {
				row.target_value = annual_value / 12;
			} else if (row.if_yes_annual_tod === "Annual") {
				row.target_value = annual_value;
			}
			frm.refresh_field("custom_if_yes_annual_tod");
		}
		
		// Update CD options
		setTimeout(() => {
			let grid_row = frm.fields_dict.custom_if_yes_annual_tod.grid.grid_rows_by_docname[cdn];
			if (grid_row) {
				let cd_field = grid_row.get_field('cd');
				if (cd_field && row.if_yes_annual_tod) {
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
