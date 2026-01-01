import { Disclosure } from "@headlessui/react";
import {
  MinusSmallIcon,
  PlusSmallIcon,
  QuestionMarkCircleIcon,
} from "@heroicons/react/24/outline";

const Faq = ({ faqs }) => {
  return (
    <div className="bg-white">
      <div className="mx-auto max-w-7xl px-6 ">
        <div className="mx-auto max-w-7xl divide-y divide-gray-900/10">
          <dl className=" space-y-3 divide-y divide-gray-900/10 pb-6">
            {faqs.map((faq) => (
              <Disclosure as="div" key={faq.question} className="pt-6">
                {({ open }) => (
                  <>
                    <dt>
                      <Disclosure.Button className="flex w-full items-start justify-between text-left text-gray-900">
                        <span className="text-base font-semibold leading-7">
                          {faq.question}
                        </span>
                        <span className="ml-6 flex h-5 items-center">
                          {open ? (
                            <MinusSmallIcon
                              className="h-6 w-6 rotate-45"
                              aria-hidden="true"
                            />
                          ) : (
                            <PlusSmallIcon
                              className="h-6 w-6 rotate-45"
                              aria-hidden="true"
                            />
                          )}
                        </span>
                      </Disclosure.Button>
                    </dt>
                    <Disclosure.Panel as="dd" className="mt-2 pr-12">
                      <p className="text-base leading-5 text-gray-600">
                        {faq.answer}
                      </p>
                    </Disclosure.Panel>
                  </>
                )}
              </Disclosure>
            ))}
          </dl>
        </div>
      </div>
    </div>
  );
};
export default Faq;
