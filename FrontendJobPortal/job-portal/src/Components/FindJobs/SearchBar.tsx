import MultiInput from "./MultiInput";
import { dropdownData } from "@/Data/JobsData";
import { Divider, RangeSlider } from '@mantine/core';
import { useDispatch } from "react-redux";
import { useState } from 'react';
import { updateFilter } from "@/Slices/FilterSlices";

const SearchBar = () => {
  const dispatch = useDispatch();
  const [value, setValue] = useState<[number, number]>([0, 300]);

  const handleChange = (event: any) => {
    dispatch(updateFilter({ salary: event }));
  };

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 sm:gap-4 px-4 sm:px-6 py-4 sm:py-6 items-center">
      {dropdownData.map((item, index) => (
        <div key={index} className="w-full flex items-center bg-mine-shaft-900/50 lg:bg-transparent rounded-lg px-2 py-1 lg:p-0">
          <div className="w-full min-w-0">
            <MultiInput {...item} />
          </div>
          <Divider mr="xs" size="xs" orientation="vertical" className="hidden lg:block ml-2" />
        </div>
      ))}
      <div className="w-full sm:col-span-2 lg:col-span-1 bg-mine-shaft-900/50 lg:bg-transparent rounded-lg px-3 py-2 lg:p-0 [&_.mantine-Slider-label]:!-translate-y-10">
        <div className="flex justify-between text-sm mb-2 text-mine-shaft-200">
          <div>Salary</div>
          <div>&#8377;{value[0]} LPA - &#8377;{value[1]} LPA</div>
        </div>

        <RangeSlider
          onChangeEnd={handleChange}
          color="brightSun.4"
          size="xs"
          value={value}
          onChange={setValue}
          labelTransitionProps={{
            transition: 'skew-down',
            duration: 150,
            timingFunction: 'linear',
          }}
        />
      </div>
    </div>
  );
};

export default SearchBar;
