export default {
	rows: [],

	getRows() {
		return this.rows;
	},

	genrowid(row) {
		const nextid = this.rows.length + 1;
		this.rows = [...this.rows,
								 {
									 rowid:nextid,
									 ...row
								 }];
	},

	addRow(newRow) {
		const nextid = this.rows.length + 1;
		this.rows = [...this.rows,
								 {
									 rowid:nextid,

									 ...newRow
								 }];

		//	input_count.setValue("");

		return this.rows
	},

	clearRows() {
		//entry_ty.text === "AR" ? insert_ar.run() : insert_ir.run()
		this.rows = [];
		return this.rows
	},

	updateRow(rowid, updatedData) {
		this.rows = this.rows.map(row => 
															row.rowid === rowid 
															? { ...row, ...updatedData }
															: row
														 );
		return this.rows
	},

	// Delete row by ItemRowId
	deleteRow(rowId) {
		this.rows = this.rows.filter(row => row.rowid !== rowId);
		return this.rows;
	},

	getFabricSummary: (data) => {
		const rows = Array.isArray(data) ? data : [];

		const totals = {};

		rows.forEach(row => {
			const item = row.Fab || "Unknown";
			const qty = Number(row.fabqty) || 0;

			totals[item] = (totals[item] || 0) + qty;
		});

		const roundHalf = value =>
		Number((Math.round(value * 2) / 2).toFixed(2));

		const fabric = Object.entries(totals).map(
			([item, total]) => ({
				item: item,
				actualQty: Number(total.toFixed(2)),
				fabqty: roundHalf(total),
				unit: "mtr"
			})
		);

		const grandTotal = rows.reduce(
			(sum, row) => sum + (Number(row.fabqty) || 0),
			0
		);

		return {
			fabric: fabric,
			total: roundHalf(grandTotal),
			actualTotal: Number(grandTotal.toFixed(2)),
			count: fabric.length
		};
	},

	properCase: (text) => {
		return (text || "")
			.toLowerCase()
			.replace(/\b\w/g, char => char.toUpperCase());
	},

	
beautifyItems: (data) => {
  const rows = typeof data === "string" ? JSON.parse(data) : data;

  return (rows || []).map(row =>
    `**${row.item || ""}**

**SFG Item:** ${row.rmitems || ""}

**Qty:** ${row.qty || "0.00"}

**Fabric:** ${row.Fab || ""}

**Fabric Qty:** ${row.fabqty || "0.00"} mtr

**Instruction:** ${row.instruct || ""}`
  ).join("\n\n--------------------\n\n");
}

}