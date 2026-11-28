import { TextInput, Button } from '@mantine/core';

const Subscribe = () => {
  return (
    <div className="mt-12 sm:mt-20 pb-5 flex flex-col md:flex-row items-center bg-mine-shaft-900 mx-4 sm:mx-10 md:mx-20 p-6 md:p-8 rounded-xl justify-around gap-6">
      <div className="text-2xl sm:text-4xl w-full md:w-2/5 font-semibold text-mine-shaft-100 text-center md:text-left">
        Never Wants to Miss <span className="text-amber-400">Any</span> Job News?
      </div>

      <div className="rounded-xl flex flex-col sm:flex-row gap-3 bg-mine-shaft-700 p-2 sm:px-3 sm:py-2 items-center w-full sm:w-auto max-w-md">
        <TextInput
          className="[&_input]:text-mine-shaft-100 font-semibold w-full sm:flex-1 min-w-0"
          variant="unstyled"
          placeholder="Your@email.com"
          size="md"
        />
        <Button className="!rounded-lg w-full sm:w-auto shrink-0" size="md" color="brightSun.4" variant="filled">
          Subscribe
        </Button>
      </div>
    </div>
  );
};

export default Subscribe;
