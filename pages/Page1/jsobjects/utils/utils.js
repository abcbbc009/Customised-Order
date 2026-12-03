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
	

}