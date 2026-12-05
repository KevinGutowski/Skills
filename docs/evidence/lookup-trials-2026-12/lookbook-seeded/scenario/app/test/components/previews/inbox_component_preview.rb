class InboxComponentPreview < ViewComponent::Preview
  def default
    render InboxComponent.new(threads: [
      { id: 1, from: "Ana", subject: "Quarterly numbers", unread: true },
      { id: 2, from: "Ben", subject: "Re: launch plan", unread: false },
      { id: 3, from: "Chloe", subject: "Lunch?", unread: false }
    ])
  end
end
