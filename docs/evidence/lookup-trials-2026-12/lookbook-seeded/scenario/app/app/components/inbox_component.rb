class InboxComponent < ViewComponent::Base
  def initialize(threads:, selected_id: nil)
    @threads = threads
    @selected_id = selected_id
  end
end
