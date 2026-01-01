import { DeleteFilled } from "@ant-design/icons";
import { MouseEvent } from "react";

export const EditCell = ({ row, table }: any) => {
  const meta = table.options.meta;
  const validRow = meta?.validRows[row.id];
  const disableSubmit = validRow
    ? Object.values(validRow)?.some((item) => !item)
    : false;

  const setEditedRows = (e: MouseEvent<HTMLButtonElement>) => {
    const elName = e.currentTarget.name;
    meta?.setEditedRows((old: []) => ({
      ...old,
      [row.id]: !old[row.id],
    }));
    if (elName !== "edit") {
      e.currentTarget.name === "cancel"
        ? meta?.revertData(row.index)
        : meta?.updateRow(row.index);
    }
  };

  const removeRow = () => {
    meta?.removeRow(row.index);
  };

  return (
    <div className="">
      <div className="">
        <button
          onClick={removeRow}
          className="rounded-full h-8 w-8 border border-gray-300 bg-red-300"
        >
          <DeleteFilled/>
        </button>
      </div>
    </div>
  );
};
