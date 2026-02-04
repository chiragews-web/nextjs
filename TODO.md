# TODO: Add Contact Form to Form.js using Netlify Form

## Completed Tasks

- [x] Add `servicesOptions` array with initial service options ("React JS Development", "UI UX Design")
- [x] Wrap form fields in `<form name="contact" data-netlify="true" onSubmit={handleSubmit}>` for Netlify integration
- [x] Add labeled input fields: text for name, email for email, tel for phone, textarea for description
- [x] Add checkboxes for services, mapped from `servicesOptions`, with proper onChange and checked logic
- [x] Add submit button
- [x] Ensure all fields are controlled components tied to formData state

## Followup Steps

- [ ] Test the form submission to ensure it works with Netlify (e.g., run the app and submit the form)
- [ ] If additional service options are needed, add them to `servicesOptions` array
