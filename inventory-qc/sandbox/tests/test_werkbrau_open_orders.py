import datetime as dt
import sys
import unittest
sys.path.insert(0, "/workspace/inventory")
import werkbrau

class OpenOrdersTests(unittest.TestCase):
    def test_raw_data_not_pivot_counts(self):
        self.assertTrue(hasattr(werkbrau, "read_open_orders_xlsx"), "native Werk Brau Data reader missing")
        rows = werkbrau.read_open_orders_xlsx("/workspace/inventory/werkbrau_new_source.xlsx")
        self.assertEqual(len(rows), 27)
        self.assertEqual(sum(float(r["qty"]) for r in rows), 80)
        self.assertEqual(rows[0]["qty"], "5")
        self.assertEqual(rows[0]["source_row"], 2)
        self.assertEqual(rows[0]["approx_ship_date"], "2026-11-12")
        self.assertEqual(rows[-1]["po"], "ESP EXC.")

    def test_stock_only_exclusions(self):
        self.assertTrue(hasattr(werkbrau, "stock_only_exclusion"), "stock-only exclusion helper missing")
        f = werkbrau.stock_only_exclusion
        self.assertEqual(f("SANDY STOCK ORDER", "Released"), "")
        self.assertIn("Non-stock", f("ESP EXC.", "Released"))
        self.assertIn("Cancelled", f("SANDY STOCK ORDER", "Canceled"))
        self.assertIn("Customer", f("STOCK - CUSTOMER ORDER", "Released"))

if __name__ == "__main__": unittest.main()
