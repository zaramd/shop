import PageTitle from "../../../components/pages/PageTitle";
import ColorsSquaresIcon from "../../../components/icons/ColorsSquaresIcon";
import AddSquareIcon from "../../../components/icons/AddSquareIcon";
import MainCard from "../../../components/card/MainCard";
import ActionBtn from "../../../components/formComponent/btn/ActionBtn";
import DeleteBtn from "../../../components/formComponent/btn/DeleteBtn";
import SearchInput from "../../../components/formComponent/SearchInput";
import TableLayout from "../../../components/layouts/table/TableLayout";
import TableRowLayout from "../../../components/layouts/table/TableRowLayout";

type Colors = {
  id: number;
  icon: string;
  name: string;
  namee: string;
  count: number;
};

const Colors = () => {
  const headerItems = ["icon", "name", "name", "product counts", ""];
  const colors: Colors[] = [
    {
      id: 1,
      icon: "black",
      name: "Redmi Note 10",
      namee: "Redmi Note 10",
      count: 42,
    },
    {
      id: 1,
      icon: "black",
      name: "Redmi Note 10",
      namee: "Redmi Note 10",
      count: 42,
    },
    {
      id: 1,
      icon: "black",
      name: "Redmi Note 10",
      namee: "Redmi Note 10",
      count: 42,
    },
  ];
  return (
    <section className="grid gap-5">
      <PageTitle
        icon={<ColorsSquaresIcon />}
        title="All colors"
        to="/products/colors"
        btnIcon={<AddSquareIcon />}
        btnTitle="Add new color"
      />
      {/* Action header part  */}
      <MainCard>
        <div className="w-full flex gap-5 items-center justify-between">
          {/* select all  */}
          <div className="flex gap-1 item-center">
            <input
              type="checkbox"
              className="w-4.75 h-4.75 rounded-xs border  border-text-black"
            />
            <span className="font-medium text-sm leading-5.25">Select all</span>
          </div>
          {/* Move to draft button  */}
          <DeleteBtn />
          <div className="flex gap-2">
            <SearchInput
              customClass="w-[640px]"
              placeholderTitle="search in products"
            />
            <ActionBtn isDark={true} title="search" />
          </div>
        </div>
      </MainCard>
      <div className="grid gap-4">
        <TableLayout
          headerItems={headerItems}
          nodDataExist={!colors.length}
          notExistBodyTitle="No products found."
        >
          {colors.map((color, index) => (
            <TableRowLayout key={index} gridColsCount={5}>
              <div className="w-8.5 h-8.5 rounded-lg border-2 border-main-secondary">
                <img src={color.icon} />
              </div>
              <div>{color.name}</div>
              <div>{color.namee}</div>
              <div>{color.count}</div>
            </TableRowLayout>
          ))}
        </TableLayout>
      </div>
    </section>
  );
};

export default Colors;
