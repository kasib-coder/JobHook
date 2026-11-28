import MultiInput from "../FindJobs/MultiInput";
import { searchFields } from "../../Data/TalentData";
import { Divider, RangeSlider, Input } from '@mantine/core';
import { useState } from 'react';
import { IconUserCircle } from "@tabler/icons-react";
import React from "react";
import { useDispatch } from "react-redux";
import { updateFilter } from "@/Slices/FilterSlices";

const SearchBar = () => {
  const dispatch = useDispatch();
  const [value, setValue] = useState<[number, number]>([0, 50]);
  const [name, setName] = useState('');

  const handleChange = (field: any, event: any) => {
    if (field === "exp") {
      dispatch(updateFilter({ exp: event }));
    } else {
      dispatch(updateFilter({ name: event.target.value }));
      setName(event.target.value);
    }
  };

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 sm:gap-4 px-4 sm:px-6 py-4 sm:py-6 items-center">
      <div className="flex items-center w-full bg-mine-shaft-900/50 lg:bg-transparent rounded-lg px-2 py-1 lg:p-0">
        <div className="text-amber-400 bg-mine-shaft-900 rounded-full p-2 mr-2 shrink-0">
          <IconUserCircle size={25} />
        </div>
        <Input
          defaultValue={name}
          onChange={(e) => handleChange("name", e)}
          className="[&_input]:!placeholder-mine-shaft-300 w-full min-w-0"
          variant="unstyled"
          placeholder="Talent Name"
        />
        <Divider mr="xs" size="xs" orientation="vertical" className="hidden lg:block ml-2" />
      </div>

      {searchFields.map((item, index) => (
        <React.Fragment key={index}>
          <div className="w-full flex items-center bg-mine-shaft-900/50 lg:bg-transparent rounded-lg px-2 py-1 lg:p-0">
            <div className="w-full min-w-0">
              <MultiInput title={item.title} icon={item.icon} options={item.options} />
            </div>
            <Divider mr="xs" size="xs" orientation="vertical" className="hidden lg:block ml-2" />
          </div>
        </React.Fragment>
      ))}

      <div className="w-full sm:col-span-2 lg:col-span-1 bg-mine-shaft-900/50 lg:bg-transparent rounded-lg px-3 py-2 lg:p-0 [&_.mantine-Slider-label]:!-translate-y-10">
        <div className="flex justify-between text-sm mb-2 text-mine-shaft-200">
          <div>Experience</div>
          <div>{value[0]} - {value[1]} Yrs</div>
        </div>

        <RangeSlider
          onChangeEnd={(e) => handleChange("exp", e)}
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
